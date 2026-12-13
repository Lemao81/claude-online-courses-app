import { notFound, redirect } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'
import { asc, desc, eq, sql } from 'drizzle-orm'
import { z } from 'zod'
import { imageDownloadUrlExpirySec } from '@/constants/config'
import { db } from '@/server/db/client'
import {
  removeCourse,
  selectOutlineLessons,
  setCourseArchived,
  setCourseDraft,
  setCoursePublished,
} from '@/server/db/courses-helpers'
import { courses, users } from '@/server/db/schema'
import { fetchUserValues } from '@/server/db/users-helpers'
import { requireEditableCourse } from '@/server/functions/access-helpers'
import { requireUserId } from '@/server/functions/auth.server'
import { validateInput } from '@/server/functions/validation-helpers'
import { enqueueAssetDeletion } from '@/server/jobs/assets-jobs'
import { createDownloadUrl } from '@/server/storage/operations'
import type { Transaction } from '@/server/types'
import type { Asset, CatalogCourse, Course, CourseOutline } from '@/types'

const courseIdSchema = z.number().int('Course id is required')

const createCourseSchema = z.object({
  title: z.string().trim().nonempty('Title is required'),
  subtitle: z.string().trim().nonempty('Subtitle is required'),
  description: z.string().trim(),
})

type CreateCourseInput = z.input<typeof createCourseSchema>

async function ensureAuthor(userId: string): Promise<void> {
  await db
    .insert(users)
    .values(await fetchUserValues(userId))
    .onConflictDoNothing()
}

async function createThumbnailUrl(
  thumbnail: Pick<Asset, 'bucket' | 'objectName'> | null,
): Promise<string | null> {
  return thumbnail
    ? createDownloadUrl(thumbnail.bucket, thumbnail.objectName, imageDownloadUrlExpirySec)
    : null
}

export const getCatalogCourses = createServerFn({
  method: 'GET',
}).handler(async (): Promise<CatalogCourse[]> => {
  const publishedCourses = await db.query.courses.findMany({
    where: eq(courses.status, 'published'),
    orderBy: [desc(courses.publishedAt), desc(courses.id)],
    columns: {
      id: true,
      title: true,
      subtitle: true,
      price: true,
      rating: true,
      ratingCount: true,
      durationSec: true,
    },
    with: {
      author: { columns: { firstName: true, lastName: true } },
      thumbnail: { columns: { bucket: true, objectName: true } },
    },
  })

  return Promise.all(
    publishedCourses.map(async ({ thumbnail, ...course }) => ({
      ...course,
      thumbnailUrl: await createThumbnailUrl(thumbnail),
    })),
  )
})

export const getAuthoredCourseOutline = createServerFn({
  method: 'GET',
})
  .validator((data: number) => validateInput(courseIdSchema, data))
  .handler(async ({ data }): Promise<CourseOutline> => {
    const userId = await requireUserId()

    const course = await db.query.courses.findFirst({
      where: eq(courses.id, data),
      with: { thumbnail: { columns: { bucket: true, objectName: true } } },
    })

    if (!course) {
      throw notFound()
    }

    if (course.authorId !== userId) {
      throw redirect({ to: '/courses' })
    }

    const { thumbnail, ...outline } = course

    return {
      ...outline,
      ...(await selectOutlineLessons(db, data)),
      thumbnailUrl: await createThumbnailUrl(thumbnail),
    }
  })

export const getAuthoredCourses = createServerFn({
  method: 'GET',
}).handler(async (): Promise<Course[]> => {
  const userId = await requireUserId()

  return db.query.courses.findMany({
    where: eq(courses.authorId, userId),
    orderBy: [asc(sql`${courses.status} = 'archived'`), desc(courses.updatedAt)],
  })
})

export const createCourse = createServerFn({
  method: 'POST',
})
  .validator((data: CreateCourseInput) => validateInput(createCourseSchema, data))
  .handler(async ({ data }): Promise<Course> => {
    const userId = await requireUserId()

    await ensureAuthor(userId)

    const [course] = await db
      .insert(courses)
      .values({
        title: data.title,
        subtitle: data.subtitle,
        description: data.description,
        authorId: userId,
      })
      .returning()

    return course
  })

const updateCourseSchema = z.object({
  id: courseIdSchema,
  title: z.string().trim().nonempty('Title is required'),
  subtitle: z.string().trim().nonempty('Subtitle is required'),
  description: z.string().trim(),
  price: z
    .string()
    .trim()
    .regex(/^\d+(\.\d{1,2})?$/, 'Price must be 0 or more, with at most two decimals')
    .regex(/^\d{1,8}(\.|$)/, 'Price must be below 100,000,000'),
})

type UpdateCourseInput = z.input<typeof updateCourseSchema>

export const updateCourse = createServerFn({
  method: 'POST',
})
  .validator((data: UpdateCourseInput) => validateInput(updateCourseSchema, data))
  .handler(async ({ data }): Promise<Course> => {
    const userId = await requireUserId()

    const course = await db.query.courses.findFirst({
      where: eq(courses.id, data.id),
      columns: { authorId: true, status: true },
    })

    if (!course) {
      throw notFound()
    }

    requireEditableCourse(course, userId)

    const [updated] = await db
      .update(courses)
      .set({
        title: data.title,
        subtitle: data.subtitle,
        description: data.description,
        price: data.price,
      })
      .where(eq(courses.id, data.id))
      .returning()

    return updated
  })

const deleteCourseSchema = z.object({
  id: courseIdSchema,
})

type DeleteCourseInput = z.input<typeof deleteCourseSchema>

export const deleteCourse = createServerFn({
  method: 'POST',
})
  .validator((data: DeleteCourseInput) => validateInput(deleteCourseSchema, data))
  .handler(async ({ data }): Promise<void> => {
    const userId = await requireUserId()

    const course = await db.query.courses.findFirst({
      where: eq(courses.id, data.id),
      columns: { authorId: true },
    })

    if (!course) {
      throw notFound()
    }

    if (course.authorId !== userId) {
      throw redirect({ to: '/courses' })
    }

    await db.transaction(async (tx) => {
      const assetIds = await removeCourse(tx, data.id)

      for (const assetId of assetIds) {
        await enqueueAssetDeletion(tx, assetId)
      }
    })
  })

const changeCourseStatusSchema = z.object({
  id: courseIdSchema,
})

type ChangeCourseStatusInput = z.input<typeof changeCourseStatusSchema>

async function changeCourseStatus(
  courseId: number,
  change: (tx: Transaction, courseId: number) => Promise<Course>,
): Promise<Course> {
  const userId = await requireUserId()

  const course = await db.query.courses.findFirst({
    where: eq(courses.id, courseId),
    columns: { authorId: true },
  })

  if (!course) {
    throw notFound()
  }

  if (course.authorId !== userId) {
    throw redirect({ to: '/courses' })
  }

  return db.transaction((tx) => change(tx, courseId))
}

export const publishCourse = createServerFn({
  method: 'POST',
})
  .validator((data: ChangeCourseStatusInput) => validateInput(changeCourseStatusSchema, data))
  .handler(({ data }): Promise<Course> => changeCourseStatus(data.id, setCoursePublished))

export const unpublishCourse = createServerFn({
  method: 'POST',
})
  .validator((data: ChangeCourseStatusInput) => validateInput(changeCourseStatusSchema, data))
  .handler(({ data }): Promise<Course> => changeCourseStatus(data.id, setCourseDraft))

export const archiveCourse = createServerFn({
  method: 'POST',
})
  .validator((data: ChangeCourseStatusInput) => validateInput(changeCourseStatusSchema, data))
  .handler(({ data }): Promise<Course> => changeCourseStatus(data.id, setCourseArchived))

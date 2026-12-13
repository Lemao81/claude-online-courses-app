import { assets, chapters, courses, enrollments, lessons, users } from '@/server/db/schema'
import type { Database, UserValues } from '@/server/types'
import type { Asset, Chapter, Course, Enrollment, Lesson } from '@/types'

type CourseValues = Partial<typeof courses.$inferInsert>

type ChapterValues = Pick<Chapter, 'courseId'> & Partial<typeof chapters.$inferInsert>

type LessonValues = Pick<Lesson, 'courseId'> & Partial<typeof lessons.$inferInsert>

type PublishedCourseValues = Omit<CourseValues, 'status'> & {
  lessons?: Partial<typeof lessons.$inferInsert>[]
}

type PublishedCourse = Course & { lessons: Lesson[] }

type AssetValues = Pick<Asset, 'ownerId'> & Partial<typeof assets.$inferInsert>

type EnrollmentValues = Pick<Enrollment, 'courseId'> & Partial<typeof enrollments.$inferInsert>

export async function insertUser(
  database: Database,
  id = `user_${crypto.randomUUID()}`,
  values: Partial<UserValues> = {},
): Promise<string> {
  const [user] = await database
    .insert(users)
    .values({ ...values, id })
    .returning({ id: users.id })

  return user.id
}

export async function insertCourse(database: Database, values: CourseValues = {}): Promise<Course> {
  const [course] = await database
    .insert(courses)
    .values({
      title: 'Course',
      subtitle: 'Subtitle',
      description: '',
      authorId: values.authorId ?? (await insertUser(database)),
      ...(values.status === 'published' && { publishedAt: new Date() }),
      ...values,
    })
    .returning()

  return course
}

export async function insertChapter(database: Database, values: ChapterValues): Promise<Chapter> {
  const [chapter] = await database
    .insert(chapters)
    .values({ title: 'Chapter', description: '', ...values })
    .returning()

  return chapter
}

export async function insertLesson(database: Database, values: LessonValues): Promise<Lesson> {
  const [lesson] = await database
    .insert(lessons)
    .values({ title: 'Lesson', ...values })
    .returning()

  return lesson
}

export async function insertAsset(database: Database, values: AssetValues): Promise<Asset> {
  const [asset] = await database
    .insert(assets)
    .values({
      kind: 'video',
      bucket: 'test',
      objectName: crypto.randomUUID(),
      contentType: 'video/mp4',
      ...values,
    })
    .returning()

  return asset
}

export async function insertPublishedCourse(
  database: Database,
  { lessons: lessonValues = [{}], ...courseValues }: PublishedCourseValues = {},
): Promise<PublishedCourse> {
  const timedLessons = lessonValues.map((v) => ({ durationSec: 60, ...v }))

  const course = await insertCourse(database, {
    durationSec: timedLessons.reduce((t, { durationSec }) => t + durationSec, 0),
    ...courseValues,
    status: 'published',
  })

  const courseLessons: Lesson[] = []

  for (const [position, values] of timedLessons.entries()) {
    const video = await insertAsset(database, {
      ownerId: course.authorId,
      status: 'ready',
      durationSec: values.durationSec,
    })

    courseLessons.push(
      await insertLesson(database, {
        position,
        ...values,
        courseId: course.id,
        videoAssetId: video.id,
      }),
    )
  }

  return { ...course, lessons: courseLessons }
}

export async function insertEnrollment(
  database: Database,
  values: EnrollmentValues,
): Promise<Enrollment> {
  const [enrollment] = await database
    .insert(enrollments)
    .values({ pricePaid: '0', userId: values.userId ?? (await insertUser(database)), ...values })
    .returning()

  return enrollment
}

import type {
  FormAsyncValidateOrFn,
  FormValidateOrFn,
  ReactFormExtendedApi,
} from '@tanstack/react-form'
import type { QueryClient } from '@tanstack/react-query'
import type { assets, chapters, courses, enrollments, lessons, users } from '@/server/db/schema'

export type User = typeof users.$inferSelect

export type Course = typeof courses.$inferSelect

export type CourseStatus = Course['status']

export type Chapter = typeof chapters.$inferSelect

export type Lesson = typeof lessons.$inferSelect

export type Asset = typeof assets.$inferSelect

export type AssetStatus = Asset['status']

export type Enrollment = typeof enrollments.$inferSelect

export type LessonVideo = Pick<Lesson, 'id' | 'title' | 'durationSec'> & {
  videoStatus: AssetStatus | null
}

export type ChapterWithLessons = Chapter & { lessons: LessonVideo[] }

export type CourseOutline = Course & {
  lessons: LessonVideo[]
  chapters: ChapterWithLessons[]
  thumbnailUrl: string | null
}

export type CatalogCourse = Pick<
  Course,
  'id' | 'title' | 'subtitle' | 'price' | 'rating' | 'ratingCount' | 'durationSec'
> & {
  author: Pick<User, 'firstName' | 'lastName'>
  thumbnailUrl: string | null
}

export type OutlineLessons = {
  lessons: LessonVideo[]
  chapters: { lessons: LessonVideo[] }[]
}

export type CourseReadiness = {
  hasLessons: boolean
  lessonsMissingVideo: LessonVideo[]
}

export type LessonOrder = { chapterId: number | null; lessonIds: number[] }

export type VideoMetadata = {
  durationSec: number
  width: number
  height: number
}

export type UploadedVideo = VideoMetadata & {
  objectName: string
}

export type UploadTarget = {
  bucket: string
  objectName: string
  contentType: string
  uploadUrl: string
}

export type AssetDeletePayload = {
  assetId: number
}

export type ColorMode = 'light' | 'dark'

export type ColorModePreference = ColorMode | 'system'

type Sync<T> = FormValidateOrFn<T> | undefined

type Async<T> = FormAsyncValidateOrFn<T> | undefined

export type FormApi<T> = ReactFormExtendedApi<
  T,
  Sync<T>,
  Sync<T>,
  Async<T>,
  Sync<T>,
  Async<T>,
  Sync<T>,
  Async<T>,
  Sync<T>,
  Async<T>,
  Async<T>,
  unknown
>

export type ChapterEditorFormValues = {
  title: string
  description: string
}

export type CourseDetailsFormValues = {
  title: string
  subtitle: string
  description: string
  price: string
}

export type NewCourseFormValues = {
  title: string
  subtitle: string
  description: string
}

export type LessonMoveTarget = {
  chapterId: number | null
  label: string
}

export type AppRouterContext = {
  queryClient: QueryClient
}

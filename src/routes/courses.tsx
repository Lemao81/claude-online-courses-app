import { createFileRoute } from '@tanstack/react-router'
import CoursesPage from '@/pages/CoursesPage'
import { getCatalogCourses } from '@/server/functions/courses-functions'

export const Route = createFileRoute('/courses')({
  loader: () => getCatalogCourses(),
  component: CoursesPage,
})

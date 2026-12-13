import { Flex, Heading } from '@chakra-ui/react'
import { getRouteApi } from '@tanstack/react-router'
import CatalogCourseGrid from '@/components/catalog/CatalogCourseGrid'

const routeApi = getRouteApi('/courses')

export default function CoursesPage(): React.JSX.Element {
  const courses = routeApi.useLoaderData()

  return (
    <Flex direction="column" gap="4" w="full" maxW="6xl" mx="auto" px="4" py="6">
      <Heading as="h1" m="0" fontSize="xl" color="fg">
        Courses
      </Heading>
      <CatalogCourseGrid courses={courses} />
    </Flex>
  )
}

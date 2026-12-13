import { SimpleGrid, Text } from '@chakra-ui/react'
import CatalogCourseCard from '@/components/catalog/CatalogCourseCard'
import type { CatalogCourse } from '@/types'

type CatalogCourseGridProps = {
  courses: CatalogCourse[]
}

export default function CatalogCourseGrid({ courses }: CatalogCourseGridProps): React.JSX.Element {
  if (courses.length === 0) {
    return (
      <Text layerStyle="emptyStateCard" textStyle="emptyState">
        No courses have been published yet.
      </Text>
    )
  }

  return (
    <SimpleGrid columns={{ base: 1, sm: 2, lg: 3 }} gap="4">
      {courses.map((c) => (
        <CatalogCourseCard key={c.id} course={c} />
      ))}
    </SimpleGrid>
  )
}

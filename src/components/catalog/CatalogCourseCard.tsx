import { Flex, Stack, Text } from '@chakra-ui/react'
import CourseThumbnailImage from '@/components/courses/CourseThumbnailImage'
import type { CatalogCourse } from '@/types'
import { formatAuthorName, formatDuration, formatPrice, formatRating } from '@/utils/formatters'

type CatalogCourseCardProps = {
  course: CatalogCourse
}

export default function CatalogCourseCard({ course }: CatalogCourseCardProps): React.JSX.Element {
  const meta = [
    formatRating(course.rating, course.ratingCount),
    formatDuration(course.durationSec),
  ].join(' · ')

  return (
    <Stack as="article" gap="3" minW="0" layerStyle="card">
      <CourseThumbnailImage thumbnailUrl={course.thumbnailUrl} placeholder="No thumbnail" />
      <Stack gap="1" flex="1">
        <Text as="h2" m="0" textStyle="title">
          {course.title}
        </Text>
        <Text textStyle="subtitle">{course.subtitle}</Text>
        <Text textStyle="meta">{formatAuthorName(course.author)}</Text>
      </Stack>
      <Flex align="baseline" justify="space-between" gap="3">
        <Text textStyle="meta">{meta}</Text>
        <Text textStyle="itemTitle">{formatPrice(course.price)}</Text>
      </Flex>
    </Stack>
  )
}

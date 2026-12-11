import { Badge, Flex, Stack, Text } from '@chakra-ui/react'
import type { Course } from '@/types'
import { formatDate, formatDuration, formatPrice, formatRating } from '@/utils/formatters'

type CourseTitleProps = {
  course: Course
}

export default function CourseTitle({ course }: CourseTitleProps): React.JSX.Element {
  const meta = [
    formatDuration(course.durationSec),
    formatPrice(course.price),
    formatRating(course.rating, course.ratingCount),
    `Updated ${formatDate(course.updatedAt)}`,
  ].join(' · ')

  return (
    <Stack gap="1" minW="0" opacity={course.status === 'archived' ? '0.6' : undefined}>
      <Flex align="center" gap="3" minW="0" mb="1.5">
        <Text textStyle="title">{course.title}</Text>
        <Badge variant={course.status} position="relative" top="-0.5">
          {course.status}
        </Badge>
      </Flex>
      <Text textStyle="subtitle">{course.subtitle}</Text>
      <Text textStyle="meta">{meta}</Text>
    </Stack>
  )
}

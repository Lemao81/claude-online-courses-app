import { Box, Flex, Heading, Link } from '@chakra-ui/react'
import { Link as RouterLink } from '@tanstack/react-router'

export default function Sidebar(): React.JSX.Element {
  return (
    <Box
      as="aside"
      flexShrink="0"
      w={{ base: 'full', md: '64' }}
      borderRightWidth={{ md: '1px' }}
      borderBottomWidth={{ base: '1px', md: '0' }}
      borderColor="border"
      px="4"
      py="6"
    >
      <Heading
        as="h2"
        m="0"
        mb="3"
        px="3"
        fontSize="sm"
        fontWeight="semibold"
        letterSpacing="wider"
        textTransform="uppercase"
        color="fg.muted"
      >
        Menu
      </Heading>
      <Flex as="nav" direction="column" gap="1">
        <Link asChild variant="menu">
          <RouterLink to="/overview">Overview</RouterLink>
        </Link>
        <Link asChild variant="menu">
          <RouterLink to="/courses">Courses</RouterLink>
        </Link>
        <Flex direction="column" gap="1" pl="4">
          <Link asChild variant="menu" fontSize="md">
            <RouterLink to="/mycourses">My Courses</RouterLink>
          </Link>
        </Flex>
        <Link asChild variant="menu">
          <RouterLink to="/about">About</RouterLink>
        </Link>
      </Flex>
    </Box>
  )
}

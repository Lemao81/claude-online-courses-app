import { Box, Heading, Text } from '@chakra-ui/react'

export default function AboutPage(): React.JSX.Element {
  return (
    <Box px="4" py="12">
      <Box as="section" layerStyle="surfacePanel" rounded="card" p={{ base: '6', sm: '8' }}>
        <Text textStyle="kicker" mb="4">
          About
        </Text>
        <Heading
          as="h1"
          mb="6"
          fontSize={{ base: '4xl', sm: '5xl' }}
          lineHeight="1.15"
          fontWeight="light"
          color="fg"
        >
          Learn at your own pace.
        </Heading>
        <Text m="0" maxW="3xl" fontSize="md" lineHeight="2rem" color="fg.muted">
          Browse courses taught by people who work in the field, follow along chapter by chapter,
          and pick up exactly where you left off. Every lesson tracks your progress, so a short
          session on the train counts just as much as a long evening at your desk.
        </Text>
      </Box>
    </Box>
  )
}

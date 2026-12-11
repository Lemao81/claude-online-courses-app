import { defineRecipe, type SystemStyleObject } from '@chakra-ui/react'

const statusStyles: SystemStyleObject = {
  flexShrink: '0',
  rounded: 'full',
  fontWeight: 'semibold',
  textTransform: 'capitalize',
}

export const badgeRecipe = defineRecipe({
  variants: {
    variant: {
      draft: {
        ...statusStyles,
        bg: 'warning.solid',
        color: 'warning.contrast',
      },
      published: {
        ...statusStyles,
        bg: 'success.solid',
        color: 'success.contrast',
      },
      archived: {
        ...statusStyles,
        bg: 'bg.emphasized',
        color: 'fg.muted',
      },
    },
    size: {
      md: {
        minH: '1.75rem',
        px: '3',
        textStyle: 'sm',
      },
    },
  },
  defaultVariants: {
    size: 'md',
  },
})

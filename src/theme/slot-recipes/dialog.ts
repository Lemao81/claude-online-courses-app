import { defineSlotRecipe } from '@chakra-ui/react'

export const dialogSlotRecipe = defineSlotRecipe({
  slots: [
    'trigger',
    'backdrop',
    'positioner',
    'content',
    'title',
    'description',
    'closeTrigger',
    'header',
    'body',
    'footer',
  ],
  base: {
    backdrop: {
      bg: 'blackAlpha.500',
    },
    content: {
      w: 'calc(100% - 2rem)',
      rounded: 'panel',
      bg: 'bg.panel',
      color: 'fg',
      boxShadow: 'overlay',
    },
    title: {
      fontFamily: 'heading',
      fontSize: 'xl',
      fontWeight: 'medium',
      letterSpacing: '0.0075em',
      color: 'fg',
    },
    description: {
      fontSize: 'sm',
      color: 'fg.muted',
    },
  },
})

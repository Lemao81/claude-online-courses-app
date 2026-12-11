import { defineSlotRecipe } from '@chakra-ui/react'

export const fieldSlotRecipe = defineSlotRecipe({
  slots: [
    'root',
    'errorText',
    'helperText',
    'input',
    'label',
    'select',
    'textarea',
    'requiredIndicator',
  ],
  base: {
    label: {
      mb: '2',
      fontSize: 'sm',
      fontWeight: 'semibold',
      color: 'fg.muted',
    },
    requiredIndicator: {
      color: 'accent.fg',
    },
  },
})

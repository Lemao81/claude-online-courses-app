import { defineRecipe, type SystemStyleObject } from '@chakra-ui/react'

const tonalStyles: SystemStyleObject = {
  h: 'auto',
  minH: '2.25rem',
  rounded: 'control',
  bg: 'bg.muted',
  px: '3.5',
  py: '1.5',
  fontSize: 'sm',
  fontWeight: 'semibold',
  color: 'fg',
  _hover: { bg: 'bg.emphasized' },
}

const controlStyles: SystemStyleObject = {
  h: 'auto',
  minH: '2.6875rem',
  rounded: 'control',
  borderWidth: '1px',
  px: '1.0625rem',
  py: '0.375rem',
  textStyle: 'control',
}

const disabledStyles: SystemStyleObject = {
  cursor: 'not-allowed',
  opacity: '1',
}

export const buttonRecipe = defineRecipe({
  base: {
    colorPalette: 'brand',
  },
  variants: {
    variant: {
      primary: {
        ...controlStyles,
        borderColor: 'transparent',
        bg: 'colorPalette.solid',
        color: 'colorPalette.contrast',
        boxShadow: 'raised',
        _hover: { bg: 'colorPalette.hover', boxShadow: 'lifted' },
        _disabled: {
          ...disabledStyles,
          bg: 'bg.emphasized',
          color: 'fg.subtle',
          boxShadow: 'none',
        },
      },
      secondary: {
        ...controlStyles,
        borderColor: 'colorPalette.fg/50',
        color: 'colorPalette.fg',
        _hover: { borderColor: 'colorPalette.fg', bg: 'accent.subtle' },
        _disabled: {
          ...disabledStyles,
          borderColor: 'border',
          bg: 'transparent',
          color: 'fg.subtle',
        },
      },
      tonal: tonalStyles,
      tonalIcon: {
        ...tonalStyles,
        rounded: 'full',
        w: '9',
        h: '9',
        minW: '9',
        px: '0',
        py: '0',
        _icon: { width: '5', height: '5' },
      },
      quiet: {
        color: 'fg.muted',
        _hover: { bg: 'bg.muted', color: 'fg' },
      },
      grip: {
        color: 'fg.subtle',
        cursor: 'grab',
        touchAction: 'none',
        _hover: { bg: 'bg.muted', color: 'fg' },
        _active: { cursor: 'grabbing' },
      },
    },
  },
})

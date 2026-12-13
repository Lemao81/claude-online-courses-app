import { createSystem, defaultConfig, defineConfig } from '@chakra-ui/react'
import { recipes } from './recipes'
import { slotRecipes } from './slot-recipes'

export const themeConfig = defineConfig({
  globalCss: {
    ':root': {
      colorScheme: 'light dark',
    },
    ':root.light': {
      colorScheme: 'light',
    },
    ':root.dark': {
      colorScheme: 'dark',
    },
    body: {
      fontSize: 'md',
      overflowWrap: 'anywhere',
      overflowX: 'hidden',
    },
    '*::selection': {
      bg: 'accent.muted',
    },
    a: {
      color: 'accent.fg',
      textDecorationColor: 'accent.fg/40',
      textDecorationThickness: '1px',
      textUnderlineOffset: '2px',
      _hover: {
        color: 'accent.fg.hover',
      },
    },
    'button, a': {
      transition:
        'background-color 180ms ease, color 180ms ease, border-color 180ms ease, box-shadow 180ms ease',
    },
  },
  theme: {
    tokens: {
      colors: {
        ink: { value: '#141414' },
        neutral: {
          50: { value: '#f7f7f7' },
          100: { value: '#f1f1f1' },
          200: { value: '#e6e6e6' },
          300: { value: '#dbdbdb' },
          400: { value: '#c4c4c4' },
          500: { value: '#9e9e9e' },
          600: { value: '#757575' },
          700: { value: '#4f4f4f' },
          800: { value: '#262626' },
          900: { value: '#1e1e1e' },
          950: { value: '#121212' },
        },
        brand: {
          50: { value: '#fff4f4' },
          100: { value: '#fee4e4' },
          200: { value: '#fdc8c9' },
          300: { value: '#fca0a4' },
          400: { value: '#f7707b' },
          500: { value: '#e24e5f' },
          600: { value: '#c53248' },
          700: { value: '#a91c37' },
          800: { value: '#8c0327' },
          900: { value: '#68021b' },
          950: { value: '#46010f' },
        },
        secondary: {
          50: { value: '#fff4f3' },
          100: { value: '#ffe4e2' },
          200: { value: '#fec8c4' },
          300: { value: '#fea09a' },
          400: { value: '#f27772' },
          500: { value: '#d85251' },
          600: { value: '#c13c3e' },
          700: { value: '#a5292d' },
          800: { value: '#89161e' },
          900: { value: '#680711' },
          950: { value: '#470006' },
        },
        success: {
          50: { value: '#f1f9f6' },
          100: { value: '#def0ea' },
          200: { value: '#c0e0d6' },
          300: { value: '#98cabb' },
          400: { value: '#70b19f' },
          500: { value: '#499380' },
          600: { value: '#36816e' },
          700: { value: '#236c5b' },
          800: { value: '#125748' },
          900: { value: '#043f33' },
          950: { value: '#022920' },
        },
        danger: {
          50: { value: '#fff4f2' },
          100: { value: '#ffe4e0' },
          200: { value: '#ffc8c1' },
          300: { value: '#fca297' },
          400: { value: '#fe6c60' },
          500: { value: '#f33733' },
          600: { value: '#d40014' },
          700: { value: '#b00a13' },
          800: { value: '#8d0c0f' },
          900: { value: '#680508' },
          950: { value: '#460203' },
        },
        warning: {
          50: { value: '#fff5ee' },
          100: { value: '#ffe6d5' },
          200: { value: '#fecca8' },
          300: { value: '#fca768' },
          400: { value: '#e97f16' },
          500: { value: '#cb6d0f' },
          600: { value: '#a85b10' },
          700: { value: '#8d4903' },
          800: { value: '#703a05' },
          900: { value: '#522902' },
          950: { value: '#361901' },
        },
        info: {
          50: { value: '#edf9fb' },
          100: { value: '#d8f1f4' },
          200: { value: '#b3e1e8' },
          300: { value: '#81ccd7' },
          400: { value: '#44adbb' },
          500: { value: '#039baa' },
          600: { value: '#0b808d' },
          700: { value: '#0d6a74' },
          800: { value: '#02555e' },
          900: { value: '#003d44' },
          950: { value: '#00272c' },
        },
      },
      fontSizes: {
        '2xs': { value: '0.6875rem' },
        xs: { value: '0.8125rem' },
        sm: { value: '0.9375rem' },
        md: { value: '1.0625rem' },
        lg: { value: '1.1875rem' },
        xl: { value: '1.375rem' },
        '2xl': { value: '1.625rem' },
        '3xl': { value: '2rem' },
        '4xl': { value: '2.5rem' },
        '5xl': { value: '3.25rem' },
        '6xl': { value: '4rem' },
      },
      fonts: {
        body: {
          value: '"Albert Sans Variable", "Albert Sans", "Helvetica Neue", Arial, sans-serif',
        },
        heading: {
          value: '"Roboto Variable", "Roboto", "Helvetica", Arial, sans-serif',
        },
      },
    },
    recipes,
    slotRecipes,
    semanticTokens: {
      colors: {
        fg: {
          DEFAULT: { value: { _light: '{colors.black/90}', _dark: '{colors.white/90}' } },
          muted: { value: { _light: '{colors.black/70}', _dark: '{colors.white/70}' } },
          subtle: { value: { _light: '{colors.black/40}', _dark: '{colors.white/40}' } },
          inverted: { value: { _light: '{colors.white/90}', _dark: '{colors.black/90}' } },
          success: { value: '{colors.success.fg}' },
          error: { value: '{colors.danger.fg}' },
        },
        bg: {
          DEFAULT: { value: { _light: '{colors.neutral.50}', _dark: '{colors.neutral.950}' } },
          subtle: { value: { _light: '{colors.neutral.100}', _dark: '{colors.neutral.900}' } },
          muted: { value: { _light: '{colors.neutral.200}', _dark: '{colors.neutral.800}' } },
          emphasized: { value: { _light: '{colors.neutral.400}', _dark: '{colors.neutral.700}' } },
          inverted: { value: { _light: '{colors.neutral.950}', _dark: '{colors.neutral.50}' } },
          panel: { value: { _light: '{colors.neutral.200}', _dark: '{colors.neutral.800}' } },
          field: { value: { _light: '{colors.white/80}', _dark: '{colors.black/80}' } },
          success: { value: { _light: '{colors.success.50}', _dark: '{colors.success.950}' } },
          error: { value: { _light: '{colors.danger.50}', _dark: '{colors.danger.950}' } },
        },
        border: {
          DEFAULT: { value: { _light: '{colors.ink/12}', _dark: '{colors.white/12}' } },
          muted: { value: { _light: '{colors.ink/8}', _dark: '{colors.white/8}' } },
          subtle: { value: { _light: '{colors.ink/4}', _dark: '{colors.white/4}' } },
          emphasized: { value: { _light: '{colors.ink/23}', _dark: '{colors.white/23}' } },
          inverted: { value: { _light: '{colors.ink}', _dark: '{colors.neutral.100}' } },
          accent: { value: '{colors.brand.muted}' },
          focus: { value: '{colors.brand.border}' },
          success: { value: '{colors.success.border}' },
          error: { value: '{colors.danger.border}' },
        },
        accent: {
          DEFAULT: { value: '{colors.brand.solid}' },
          fg: {
            DEFAULT: { value: '{colors.brand.fg}' },
            hover: { value: { _light: '{colors.brand.900}', _dark: '{colors.brand.200}' } },
          },
          subtle: { value: { _light: '{colors.ink/12}', _dark: '{colors.brand.950}' } },
          muted: { value: { _light: '{colors.ink/16}', _dark: '{colors.brand.900}' } },
        },
        brand: {
          contrast: { value: 'white' },
          fg: { value: { _light: '{colors.brand.800}', _dark: '{colors.brand.300}' } },
          subtle: { value: { _light: '{colors.brand.800/12}', _dark: '{colors.brand.950}' } },
          muted: { value: { _light: '{colors.brand.800/20}', _dark: '{colors.brand.900}' } },
          emphasized: { value: { _light: '{colors.brand.800/28}', _dark: '{colors.brand.800}' } },
          solid: { value: { _light: '{colors.brand.800}', _dark: '{colors.brand.600}' } },
          hover: { value: { _light: '{colors.brand.900}', _dark: '{colors.brand.700}' } },
          focusRing: { value: { _light: '{colors.brand.800}', _dark: '{colors.brand.400}' } },
          border: { value: { _light: '{colors.brand.800}', _dark: '{colors.brand.400}' } },
        },
        secondary: {
          contrast: { value: 'white' },
          fg: { value: { _light: '{colors.secondary.700}', _dark: '{colors.secondary.300}' } },
          subtle: { value: { _light: '{colors.secondary.100}', _dark: '{colors.secondary.950}' } },
          muted: { value: { _light: '{colors.secondary.200}', _dark: '{colors.secondary.900}' } },
          emphasized: {
            value: { _light: '{colors.secondary.300}', _dark: '{colors.secondary.800}' },
          },
          solid: { value: '{colors.secondary.600}' },
          hover: { value: '{colors.secondary.700}' },
          focusRing: {
            value: { _light: '{colors.secondary.600}', _dark: '{colors.secondary.400}' },
          },
          border: { value: { _light: '{colors.secondary.600}', _dark: '{colors.secondary.400}' } },
        },
        success: {
          contrast: { value: 'white' },
          fg: { value: { _light: '{colors.success.700}', _dark: '{colors.success.300}' } },
          subtle: { value: { _light: '{colors.success.100}', _dark: '{colors.success.950}' } },
          muted: { value: { _light: '{colors.success.200}', _dark: '{colors.success.900}' } },
          emphasized: { value: { _light: '{colors.success.300}', _dark: '{colors.success.800}' } },
          solid: { value: '{colors.success.600}' },
          hover: { value: '{colors.success.700}' },
          focusRing: { value: { _light: '{colors.success.600}', _dark: '{colors.success.400}' } },
          border: { value: { _light: '{colors.success.600}', _dark: '{colors.success.400}' } },
        },
        danger: {
          contrast: { value: 'white' },
          fg: { value: { _light: '{colors.danger.700}', _dark: '{colors.danger.300}' } },
          subtle: { value: { _light: '{colors.danger.100}', _dark: '{colors.danger.950}' } },
          muted: { value: { _light: '{colors.danger.200}', _dark: '{colors.danger.900}' } },
          emphasized: { value: { _light: '{colors.danger.300}', _dark: '{colors.danger.800}' } },
          solid: { value: '{colors.danger.600}' },
          hover: { value: '{colors.danger.700}' },
          focusRing: { value: { _light: '{colors.danger.600}', _dark: '{colors.danger.400}' } },
          border: { value: { _light: '{colors.danger.600}', _dark: '{colors.danger.400}' } },
        },
        warning: {
          contrast: { value: '{colors.ink}' },
          fg: { value: { _light: '{colors.warning.700}', _dark: '{colors.warning.300}' } },
          subtle: { value: { _light: '{colors.warning.100}', _dark: '{colors.warning.950}' } },
          muted: { value: { _light: '{colors.warning.200}', _dark: '{colors.warning.900}' } },
          emphasized: { value: { _light: '{colors.warning.300}', _dark: '{colors.warning.800}' } },
          solid: { value: '{colors.warning.400}' },
          hover: { value: { _light: '{colors.warning.500}', _dark: '{colors.warning.300}' } },
          focusRing: { value: { _light: '{colors.warning.500}', _dark: '{colors.warning.400}' } },
          border: { value: { _light: '{colors.warning.500}', _dark: '{colors.warning.400}' } },
        },
        info: {
          contrast: { value: '{colors.ink}' },
          fg: { value: { _light: '{colors.info.700}', _dark: '{colors.info.300}' } },
          subtle: { value: { _light: '{colors.info.100}', _dark: '{colors.info.950}' } },
          muted: { value: { _light: '{colors.info.200}', _dark: '{colors.info.900}' } },
          emphasized: { value: { _light: '{colors.info.300}', _dark: '{colors.info.800}' } },
          solid: { value: '{colors.info.400}' },
          hover: { value: { _light: '{colors.info.500}', _dark: '{colors.info.300}' } },
          focusRing: { value: { _light: '{colors.info.500}', _dark: '{colors.info.400}' } },
          border: { value: { _light: '{colors.info.500}', _dark: '{colors.info.400}' } },
        },
      },
      radii: {
        icon: { value: '0.5rem' },
        field: { value: '0.5rem' },
        control: { value: '0.5rem' },
        card: { value: '1rem' },
        panel: { value: '1rem' },
      },
      shadows: {
        raised: {
          value:
            '0 3px 1px -2px {colors.black/20}, 0 2px 2px 0 {colors.black/14}, 0 1px 5px 0 {colors.black/12}',
        },
        lifted: {
          value:
            '0 2px 4px -1px {colors.black/20}, 0 4px 5px 0 {colors.black/14}, 0 1px 10px 0 {colors.black/12}',
        },
        overlay: {
          value:
            '0 11px 15px -7px {colors.black/20}, 0 24px 38px 3px {colors.black/14}, 0 9px 46px 8px {colors.black/12}',
        },
        focusRing: { value: 'inset 0 0 0 1px {colors.border.focus}' },
        dropRing: { value: '0 0 0 2px {colors.accent}' },
      },
    },
    textStyles: {
      title: {
        value: {
          fontSize: 'md',
          fontWeight: 'bold',
          color: 'fg',
        },
      },
      itemTitle: {
        value: {
          fontSize: 'sm',
          fontWeight: 'semibold',
          color: 'fg',
        },
      },
      subtitle: {
        value: {
          fontSize: 'sm',
          color: 'fg.muted',
        },
      },
      meta: {
        value: {
          fontSize: 'xs',
          color: 'fg.muted',
        },
      },
      sectionLabel: {
        value: {
          fontSize: 'xs',
          fontWeight: 'semibold',
          letterSpacing: '0.08333em',
          textTransform: 'uppercase',
          color: 'fg.muted',
        },
      },
      sectionHeading: {
        value: {
          fontFamily: 'heading',
          fontSize: 'xl',
          fontWeight: 'medium',
          lineHeight: '1.6',
          letterSpacing: '0.0075em',
          color: 'fg',
        },
      },
      kicker: {
        value: {
          fontSize: 'xs',
          fontWeight: 'bold',
          letterSpacing: '0.08333em',
          textTransform: 'uppercase',
          color: 'accent.fg',
        },
      },
      emptyState: {
        value: {
          fontSize: 'sm',
          textAlign: 'center',
          color: 'fg.muted',
        },
      },
      errorText: {
        value: {
          fontSize: 'sm',
          color: 'fg.error',
        },
      },
      control: {
        value: {
          fontSize: 'sm',
          fontWeight: 'semibold',
          lineHeight: '1.75',
          letterSpacing: '0.02857em',
          textTransform: 'uppercase',
        },
      },
    },
    layerStyles: {
      row: {
        value: {
          borderRadius: 'control',
          bg: 'bg.subtle',
          paddingInline: '1rem',
          paddingBlock: '0.625rem',
        },
      },
      chapterPanel: {
        value: {
          borderRadius: 'panel',
          bg: 'bg.panel',
          paddingInline: '1.25rem',
          paddingBlock: '1.25rem',
        },
      },
      emptyStateRow: {
        value: {
          borderRadius: 'control',
          borderWidth: '1px',
          borderStyle: 'dashed',
          borderColor: 'border.emphasized',
          bg: 'bg.subtle',
          paddingInline: '1rem',
          paddingBlock: '1.25rem',
        },
      },
      emptyStateCard: {
        value: {
          borderRadius: 'card',
          borderWidth: '1px',
          borderStyle: 'dashed',
          borderColor: 'border.emphasized',
          bg: 'bg.panel',
          paddingInline: '1rem',
          paddingBlock: '2rem',
        },
      },
      container: {
        value: {
          width: 'min(1440px, calc(100% - 2rem))',
          marginInline: 'auto',
        },
      },
      card: {
        value: {
          borderRadius: 'card',
          bg: 'bg.panel',
          paddingInline: '1.25rem',
          paddingBlock: '1rem',
          transition: 'box-shadow 180ms ease',
          _hover: {
            boxShadow: 'raised',
          },
        },
      },
      surfacePanel: {
        value: {
          bg: 'bg.panel',
          transition: 'background-color 180ms ease, color 180ms ease',
        },
      },
    },
  },
})

export const system = createSystem(defaultConfig, themeConfig)

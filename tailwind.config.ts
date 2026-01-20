import type { Config } from 'tailwindcss'
import plugin from 'tailwindcss/plugin'
import flowbite from 'flowbite-react/tailwind'
import defaultTheme from 'tailwindcss/defaultTheme'

const config: Config = {
  darkMode: 'selector',
  content: ['./src/**/*.html', './src/**/*.{js,jsx,ts,tsx}', flowbite.content()],
  theme: {
    extend: {
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))'
      },
      colors: {
        light: {
          'primary-gray': '#F0F0F0',
          'background-gray': '#F9F9F9',
          'input-background': '#F5F5F5'
        },
        primary: {
          gray: { DEFAULT: '#425465' },
          rose: { DEFAULT: '#aa1f2e', disabled: '#f5959a', hover: '#C04A4F' }
        },
        stone: '#262626',
        bg: { DEFAULT: '#F5F5F5' },
        text: { secondary: '#93979C' }
      },
      fontFamily: {
        josefin: ['Times New Roman', 'sans-serif']
      },
      fontSize: { '5xl': '45px' }
    },
    screens: {
      xs: '475px',
      ...defaultTheme.screens
    }
  },
  plugins: [
    plugin(function ({ addUtilities }) {
      const newUtilities = {
        '.text-justify': {
          textAlign: 'justify'
        }
      }

      addUtilities(newUtilities)
    }),
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
    flowbite.plugin()
  ]
}
export default config

/**
 * plugins/vuetify.ts
 *
 * Framework documentation: https://vuetifyjs.com
 */

// Styles
import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'

// Composables
import { createVuetify, type ThemeDefinition } from 'vuetify'

const lightTheme: ThemeDefinition = {
  dark: false,
  colors: {
    background: '#f4f6fb',
    surface: '#ffffff',
    primary: '#4b6bfb',
    secondary: '#7b8fa1',
    error: '#ff4b5c',
    info: '#4b6bfb',
    success: '#3bcf8e',
    warning: '#ffb648',
  },
}

const darkTheme: ThemeDefinition = {
  dark: true,
  colors: {
    background: '#050716',
    surface: '#0d1024',
    primary: '#4b6bfb',
    secondary: '#8ea1c7',
    error: '#ff6b81',
    info: '#4b6bfb',
    success: '#42d392',
    warning: '#ffb648',
  },
}

// https://vuetifyjs.com/en/introduction/why-vuetify/#feature-guides
export default createVuetify({
  theme: {
    defaultTheme: 'darkTheme',
    themes: {
      lightTheme,
      darkTheme,
    },
  },
})

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/eslint', '@nuxt/icon', 'vuetify-nuxt-module'],
  // css: ['@/assets/css/main.css'],
  vuetify: {
    moduleOptions: {
      prefixComposables: true,
    },
    vuetifyOptions: {
      theme: {
        defaultTheme: 'light',
        themes: {
          light: {
            colors: {
              primary: '#e66d62', // Indigo 600
              secondary: '#64748B', // Slate 500
              background: '#F8FAFC', // Slate 50
              surface: '#FFFFFF',
              error: '#EF4444',
              info: '#3B82F6',
              success: '#22C55E',
              warning: '#F59E0B',
            },
          },
        },
      },
    },
  },
})
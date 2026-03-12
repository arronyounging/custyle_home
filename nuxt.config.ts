// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },

  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxtjs/google-fonts',
  ],

  googleFonts: {
    families: {
      'Space+Grotesk': [400, 500, 600, 700],
      'Inter': [400, 500, 600, 700],
      'DM+Sans': [400, 500, 600, 700],
    },
    display: 'swap',
    preload: true,
  },

  app: {
    head: {
      title: 'Custyle — Your Vibe, Made Real',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'AI-powered custom merchandise platform. Describe your idea, AI designs it, get it shipped worldwide.' },
      ],
      htmlAttrs: {
        lang: 'en',
      },
      link: [
        // Clash Display from CDN
        { rel: 'stylesheet', href: 'https://api.fontshare.com/v2/css?f[]=clash-display@400,500,600,700&display=swap' },
      ],
    },
  },

  css: ['~/assets/css/main.css'],
})

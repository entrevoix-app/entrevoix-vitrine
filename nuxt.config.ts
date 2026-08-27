const baseURL = process.env.NUXT_APP_BASE_URL || (process.env.GITHUB_ACTIONS === 'true' ? '/entrevoix-vitrine/' : '/')

export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/ui',
    '@nuxtjs/i18n'
  ],

  app: {
    baseURL
  },

  css: ['~/assets/css/main.css'],

  runtimeConfig: {
    public: {
      siteUrl: 'https://entrevoix-app.github.io/entrevoix-vitrine'
    }
  },

  routeRules: {
    '/': { prerender: true },
    '/fr/': { prerender: true },
    '/voice-dictation-mac/': { prerender: true },
    '/fr/dictee-vocale-mac/': { prerender: true },
    '/privacy/': { prerender: true },
    '/fr/confidentialite/': { prerender: true },
    '/download/': { prerender: true },
    '/fr/telecharger/': { prerender: true },
    '/404': { prerender: true }
  },

  compatibilityDate: '2026-08-27',

  nitro: {
    preset: 'github_pages',
    prerender: {
      crawlLinks: false,
      routes: [
        '/',
        '/fr/',
        '/voice-dictation-mac/',
        '/fr/dictee-vocale-mac/',
        '/privacy/',
        '/fr/confidentialite/',
        '/download/',
        '/fr/telecharger/',
        '/404'
      ]
    }
  },

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  },

  i18n: {
    defaultLocale: 'en',
    strategy: 'prefix_except_default',
    // Keep both localized routes directly testable while the site is being built.
    detectBrowserLanguage: false,
    langDir: 'locales',
    locales: [
      { code: 'en', language: 'en', file: 'en.json' },
      { code: 'fr', language: 'fr', file: 'fr.json' }
    ]
  }
})

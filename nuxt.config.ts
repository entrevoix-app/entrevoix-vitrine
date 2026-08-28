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

  ui: {
    experimental: {
      componentDetection: true
    }
  },

  runtimeConfig: {
    public: {
      siteUrl: 'https://entrevoix-app.github.io/entrevoix-vitrine'
    }
  },

  routeRules: {
    '/': { prerender: true },
    '/iphone/': { prerender: true },
    '/fonctionnalites/**': { prerender: true },
    '/cas-usage/**': { prerender: true },
    '/comparatifs/**': { prerender: true },
    '/guides/**': { prerender: true },
    '/tarifs/': { prerender: true },
    '/securite/': { prerender: true },
    '/aide/': { prerender: true },
    '/changelog/': { prerender: true },
    '/404': { prerender: true }
  },

  features: {
    noScripts: true
  },

  compatibilityDate: '2026-08-27',

  nitro: {
    preset: 'github_pages',
    prerender: {
      crawlLinks: false,
      routes: [
        '/',
        '/voice-dictation-mac/',
        '/fr/dictee-vocale-mac/',
        '/privacy/',
        '/fr/confidentialite/',
        '/download/',
        '/fr/telecharger/',
        '/iphone/',
        '/fr/iphone/',
        '/fonctionnalites/nettoyage-du-texte/',
        '/fonctionnalites/confidentialite/',
        '/fonctionnalites/toutes-les-applications/',
        '/cas-usage/developpeurs/',
        '/fr/fonctionnalites/confidentialite/',
        '/fr/fonctionnalites/toutes-les-applications/',
        '/fr/cas-usage/developpeurs/',
        '/cas-usage/professionnels/',
        '/fr/cas-usage/professionnels/',
        '/comparatifs/dictee-apple/',
        '/fr/comparatifs/dictee-apple/',
        '/comparatifs/wispr-flow/',
        '/fr/comparatifs/wispr-flow/',
        '/guides/dictee-vocale-mac/',
        '/fr/guides/dictee-vocale-mac/',
        '/guides/dictee-hors-ligne/',
        '/fr/guides/dictee-hors-ligne/',
        '/tarifs/',
        '/fr/tarifs/',
        '/securite/',
        '/fr/securite/',
        '/aide/',
        '/fr/aide/',
        '/changelog/',
        '/fr/changelog/',
        '/fr/',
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

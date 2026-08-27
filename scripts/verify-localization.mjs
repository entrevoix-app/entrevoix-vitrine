import { readFile } from 'node:fs/promises'

const sourceOnly = process.argv.includes('--source')

if (!sourceOnly) {
  throw new Error('Pass --source to verify the localization source configuration.')
}

const [nuxtConfig, routes, home] = await Promise.all([
  readFile(new URL('../nuxt.config.ts', import.meta.url), 'utf8'),
  readFile(new URL('../app/utils/localized-routes.ts', import.meta.url), 'utf8'),
  readFile(new URL('../app/pages/index.vue', import.meta.url), 'utf8')
])

const assertions = [
  nuxtConfig.includes('defaultLocale: \'en\''),
  nuxtConfig.includes('strategy: \'prefix_except_default\''),
  nuxtConfig.includes('detectBrowserLanguage: false'),
  nuxtConfig.includes('{ code: \'en\', language: \'en\', file: \'en.json\' }'),
  nuxtConfig.includes('{ code: \'fr\', language: \'fr\', file: \'fr.json\' }'),
  nuxtConfig.includes('siteUrl: \'https://entrevoix-app.github.io/entrevoix-vitrine\''),
  routes.includes('en: \'/\''),
  routes.includes('fr: \'/fr/\''),
  routes.includes('getLocalizedAppPath'),
  routes.includes('getLocalizedCanonicalUrl'),
  home.includes('getLocalizedAppPath(\'home\', \'en\', appBaseURL)'),
  home.includes('getLocalizedAppPath(\'home\', \'fr\', appBaseURL)'),
  home.includes('hreflang: \'en\''),
  home.includes('hreflang: \'fr\''),
  home.includes('hreflang: \'x-default\'')
]

if (assertions.some(assertion => !assertion)) {
  throw new Error('Localized route or SEO source configuration is incomplete.')
}

console.log('localized source verification passed')

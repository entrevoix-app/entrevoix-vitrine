import { readFile } from 'node:fs/promises'

const sourceOnly = process.argv.includes('--source')

if (!sourceOnly) {
  throw new Error('Pass --source to verify the localization source configuration.')
}

const [nuxtConfig, routes, seo, header] = await Promise.all([
  readFile(new URL('../nuxt.config.ts', import.meta.url), 'utf8'),
  readFile(new URL('../app/utils/localized-routes.ts', import.meta.url), 'utf8'),
  readFile(new URL('../app/composables/useLocalizedPageSeo.ts', import.meta.url), 'utf8'),
  readFile(new URL('../app/components/SiteHeader.vue', import.meta.url), 'utf8')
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
  header.includes('getLocalizedAppPath(\'home\', \'en\', appBaseURL)'),
  header.includes('getLocalizedAppPath(\'home\', \'fr\', appBaseURL)'),
  seo.includes('hreflang: \'en\''),
  seo.includes('hreflang: \'fr\''),
  seo.includes('hreflang: \'x-default\'')
]

if (assertions.some(assertion => !assertion)) {
  throw new Error('Localized route or SEO source configuration is incomplete.')
}

console.log('localized source verification passed')

import { readFile } from 'node:fs/promises'

if (!process.argv.includes('--source')) {
  throw new Error('Pass --source to verify the marketing-site source configuration.')
}

const files = await Promise.all([
  readFile(new URL('../nuxt.config.ts', import.meta.url), 'utf8'),
  readFile(new URL('../app/utils/localized-routes.ts', import.meta.url), 'utf8'),
  readFile(new URL('../app/composables/useLocalizedPageSeo.ts', import.meta.url), 'utf8'),
  readFile(new URL('../app/components/SiteHeader.vue', import.meta.url), 'utf8'),
  readFile(new URL('../app/pages/index.vue', import.meta.url), 'utf8'),
  readFile(new URL('../app/pages/voice-dictation-mac.vue', import.meta.url), 'utf8'),
  readFile(new URL('../app/pages/privacy.vue', import.meta.url), 'utf8'),
  readFile(new URL('../app/pages/download.vue', import.meta.url), 'utf8'),
  readFile(new URL('../i18n/locales/en.json', import.meta.url), 'utf8'),
  readFile(new URL('../i18n/locales/fr.json', import.meta.url), 'utf8'),
  readFile(new URL('../public/robots.txt', import.meta.url), 'utf8'),
  readFile(new URL('../public/sitemap.xml', import.meta.url), 'utf8')
])

const [nuxtConfig, routes, seo, header, home, macDictation, privacy, download, english, french, robots, sitemap] = files
const expectedRouteMapEntries = [
  'en: \'/voice-dictation-mac/\'',
  'fr: \'/fr/dictee-vocale-mac/\'',
  'en: \'/privacy/\'',
  'fr: \'/fr/confidentialite/\'',
  'en: \'/download/\'',
  'fr: \'/fr/telecharger/\''
]
const expectedPrerenderPaths = [
  '\'/voice-dictation-mac/\'',
  '\'/fr/dictee-vocale-mac/\'',
  '\'/privacy/\'',
  '\'/fr/confidentialite/\'',
  '\'/download/\'',
  '\'/fr/telecharger/\''
]
const expectedSitemapUrls = [
  'https://entrevoix-app.github.io/entrevoix-vitrine/',
  'https://entrevoix-app.github.io/entrevoix-vitrine/fr/',
  'https://entrevoix-app.github.io/entrevoix-vitrine/voice-dictation-mac/',
  'https://entrevoix-app.github.io/entrevoix-vitrine/fr/dictee-vocale-mac/',
  'https://entrevoix-app.github.io/entrevoix-vitrine/privacy/',
  'https://entrevoix-app.github.io/entrevoix-vitrine/fr/confidentialite/',
  'https://entrevoix-app.github.io/entrevoix-vitrine/download/',
  'https://entrevoix-app.github.io/entrevoix-vitrine/fr/telecharger/'
]

const assertions = [
  ...expectedRouteMapEntries.map(path => routes.includes(path)),
  ...expectedPrerenderPaths.map(path => nuxtConfig.includes(path)),
  ...expectedSitemapUrls.map(url => sitemap.includes(url)),
  seo.includes('hreflang: \'en\''),
  seo.includes('hreflang: \'fr\''),
  seo.includes('hreflang: \'x-default\''),
  header.includes('\'macDictation\''),
  header.includes('\'privacy\''),
  header.includes('\'download\''),
  home.includes('route: \'home\''),
  macDictation.includes('route: \'macDictation\''),
  privacy.includes('route: \'privacy\''),
  download.includes('route: \'download\''),
  download.includes('https://github.com/entrevoix-app/entrevoix-macos/releases/latest'),
  english.includes('GitHub Releases’ public, aggregated asset-download count'),
  french.includes('nombre public et agrégé de téléchargements de fichier'),
  english.includes('does not silently substitute one for the other'),
  french.includes('ne basculent jamais silencieusement vers un modèle distant'),
  robots.includes('Sitemap: https://entrevoix-app.github.io/entrevoix-vitrine/sitemap.xml')
]

if (assertions.some(assertion => !assertion)) {
  throw new Error('Marketing site source configuration is incomplete.')
}

console.log('marketing source verification passed')

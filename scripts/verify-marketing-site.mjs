import { readFile } from 'node:fs/promises'

if (!process.argv.includes('--source')) throw new Error('Pass --source to verify the marketing-site source configuration.')

const [config, pages, seo, intentComponent, robots, sitemap] = await Promise.all([
  readFile(new URL('../nuxt.config.ts', import.meta.url), 'utf8'),
  readFile(new URL('../app/data/intent-pages.ts', import.meta.url), 'utf8'),
  readFile(new URL('../app/composables/useLocalizedPageSeo.ts', import.meta.url), 'utf8'),
  readFile(new URL('../app/components/IntentLandingPage.vue', import.meta.url), 'utf8'),
  readFile(new URL('../public/robots.txt', import.meta.url), 'utf8'),
  readFile(new URL('../public/sitemap.xml', import.meta.url), 'utf8')
])
const required = [
  { en: '/voice-dictation-mac/', fr: '/fr/dictee-vocale-mac/' },
  { en: '/iphone/', fr: '/fr/iphone/' },
  { en: '/comparatifs/dictee-apple/', fr: '/fr/comparatifs/dictee-apple/' },
  { en: '/comparatifs/wispr-flow/', fr: '/fr/comparatifs/wispr-flow/' },
  { en: '/guides/dictee-vocale-mac/', fr: '/fr/guides/dictee-vocale-mac/' },
  { en: '/guides/dictee-hors-ligne/', fr: '/fr/guides/dictee-hors-ligne/' },
  { en: '/download/', fr: '/fr/telecharger/' }
]

const assertions = [
  required.every(({ en, fr }) => [en, fr].every(route => config.includes(`'${route}'`) && sitemap.includes(route))),
  pages.includes('Informations vérifiées le 28 août 2026'),
  pages.includes('Information checked August 28, 2026'),
  seo.includes('rel: \'canonical\''),
  seo.includes('hreflang: \'en\''),
  seo.includes('hreflang: \'fr\''),
  seo.includes('\'SoftwareApplication\''),
  seo.includes('twitterImage'),
  intentComponent.includes('\'BreadcrumbList\''),
  robots.includes('User-agent: OAI-SearchBot\nAllow: /'),
  robots.includes('User-agent: GPTBot\nDisallow: /')
]

if (assertions.some(assertion => !assertion)) throw new Error('Marketing intent configuration is incomplete.')

console.log('marketing source verification passed')

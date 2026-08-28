import { access, readFile } from 'node:fs/promises'

const siteUrl = 'https://entrevoix-app.github.io/entrevoix-vitrine'
const intentRoutes = [
  '/iphone/', '/fonctionnalites/nettoyage-du-texte/', '/fonctionnalites/confidentialite/',
  '/fonctionnalites/toutes-les-applications/', '/cas-usage/developpeurs/', '/cas-usage/professionnels/',
  '/comparatifs/dictee-apple/', '/comparatifs/wispr-flow/', '/guides/dictee-vocale-mac/',
  '/guides/dictee-hors-ligne/', '/tarifs/', '/securite/', '/aide/', '/changelog/'
]
const intentPages = ['iphone', 'textCleanup', 'privacyFeature', 'allApps', 'developers', 'professionals', 'appleComparison', 'wisprComparison', 'macGuide', 'offlineGuide', 'pricing', 'security', 'help', 'changelog']

function outputPath(route) {
  return route === '/' ? 'index.html' : `${route.slice(1)}index.html`
}

async function sourceCheck() {
  const [nuxt, sitemap, routes, pages] = await Promise.all([
    readFile(new URL('../nuxt.config.ts', import.meta.url), 'utf8'), readFile(new URL('../public/sitemap.xml', import.meta.url), 'utf8'),
    readFile(new URL('../app/utils/localized-routes.ts', import.meta.url), 'utf8'), readFile(new URL('../app/data/intent-pages.ts', import.meta.url), 'utf8')
  ])
  const expected = intentRoutes.every(route => nuxt.includes(`'${route}'`) && sitemap.includes(`${siteUrl}${route}`) && sitemap.includes(`${siteUrl}/fr${route}`))
  if (!expected || !nuxt.includes('defaultLocale: \'en\'') || !routes.includes('fr: \'/fr/dictee-vocale-mac/\'') || !intentPages.every(key => pages.includes(`${key}: {`))) throw new Error('Localized intent routes are incomplete in source configuration.')
  console.log('intent source verification passed')
}

async function contentCheck() {
  const [page, pages] = await Promise.all([readFile(new URL('../app/components/IntentLandingPage.vue', import.meta.url), 'utf8'), readFile(new URL('../app/data/intent-pages.ts', import.meta.url), 'utf8')])
  const checks = [page.includes('content.demoPlaceholder'), page.includes('content.faq'), page.includes('ctaHref'), pages.includes('Placeholder —'), pages.includes('Informations vérifiées le 28 août 2026'), pages.includes('https://support.apple.com/'), pages.includes('https://wisprflow.ai/pricing')]
  if (checks.some(check => !check)) throw new Error('Intent page content lacks required differentiation or comparison provenance.')
  console.log('intent content verification passed')
}

async function generatedCheck() {
  const root = new URL('../.output/public/', import.meta.url)
  const pages = await Promise.all(intentRoutes.map(async (route) => {
    const file = new URL(outputPath(route), root)
    await access(file)
    return readFile(file, 'utf8')
  }))
  if (pages.some(page => !page.includes('Entrevoix')) || !pages.some(page => page.includes('Entrevoix or Wispr Flow'))) throw new Error('Generated English intent pages are incomplete.')
  const rootRelativeLinks = ['href="/macos/"', 'href="/telecharger/"', 'href="/fonctionnalites/confidentialite/"', 'href="/confidentialite/"']
  if (pages.some(page => rootRelativeLinks.some(link => page.includes(link)))) throw new Error('Generated intent pages contain GitHub Pages-incompatible root-relative internal links.')
  console.log('intent generated verification passed')
}

if (process.argv.includes('--source')) await sourceCheck()
else if (process.argv.includes('--content')) await contentCheck()
else if (process.argv.includes('--generated')) await generatedCheck()
else throw new Error('Pass --source, --content, or --generated.')

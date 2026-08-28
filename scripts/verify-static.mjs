import { access, readdir, readFile, stat } from 'node:fs/promises'

const root = new URL('../.output/public/', import.meta.url)
const siteUrl = 'https://entrevoix-app.github.io/entrevoix-vitrine'
const paths = [
  { path: 'index.html', canonical: '/', en: '/', fr: '/fr/' },
  { path: 'fr/index.html', canonical: '/fr/', en: '/', fr: '/fr/' },
  { path: 'voice-dictation-mac/index.html', canonical: '/voice-dictation-mac/', en: '/voice-dictation-mac/', fr: '/fr/dictee-vocale-mac/' },
  { path: 'fr/dictee-vocale-mac/index.html', canonical: '/fr/dictee-vocale-mac/', en: '/voice-dictation-mac/', fr: '/fr/dictee-vocale-mac/' },
  { path: 'comparatifs/dictee-apple/index.html', canonical: '/comparatifs/dictee-apple/', en: '/comparatifs/dictee-apple/', fr: '/fr/comparatifs/dictee-apple/' },
  { path: 'fr/comparatifs/dictee-apple/index.html', canonical: '/fr/comparatifs/dictee-apple/', en: '/comparatifs/dictee-apple/', fr: '/fr/comparatifs/dictee-apple/' },
  { path: 'guides/dictee-vocale-mac/index.html', canonical: '/guides/dictee-vocale-mac/', en: '/guides/dictee-vocale-mac/', fr: '/fr/guides/dictee-vocale-mac/' },
  { path: 'fr/guides/dictee-vocale-mac/index.html', canonical: '/fr/guides/dictee-vocale-mac/', en: '/guides/dictee-vocale-mac/', fr: '/fr/guides/dictee-vocale-mac/' },
  { path: 'download/index.html', canonical: '/download/', en: '/download/', fr: '/fr/telecharger/' },
  { path: 'fr/telecharger/index.html', canonical: '/fr/telecharger/', en: '/download/', fr: '/fr/telecharger/' }
]
const pages = await Promise.all(paths.map(async (page) => {
  await access(new URL(page.path, root))
  return { ...page, html: await readFile(new URL(page.path, root), 'utf8') }
}))
const assetDirectory = new URL('_nuxt/', root)
const cssFiles = (await readdir(assetDirectory)).filter(file => file.endsWith('.css'))
const cssSize = (await Promise.all(cssFiles.map(file => stat(new URL(file, assetDirectory))))).reduce((total, file) => total + file.size, 0)

const pageHasLocalizedMetadata = ({ html, canonical, en, fr }) => html.includes(`<link rel="canonical" href="${siteUrl}${canonical}">`)
  && html.includes(`<link rel="alternate" hreflang="en" href="${siteUrl}${en}">`)
  && html.includes(`<link rel="alternate" hreflang="fr" href="${siteUrl}${fr}">`)
  && html.includes(`<link rel="alternate" hreflang="x-default" href="${siteUrl}${en}">`)
  && html.includes('<h1')

const home = pages.find(page => page.path === 'index.html')?.html
const intentPages = pages.filter(page => page.path.includes('comparatifs/') || page.path.includes('guides/'))
const assertions = [
  pages.every(page => page.html.includes('Entrevoix') && pageHasLocalizedMetadata(page)),
  pages.every(page => !page.html.includes('<script src=') && !page.html.includes('_payload.json')),
  cssSize < 100 * 1024,
  Boolean(home?.includes('SoftwareApplication')),
  Boolean(home?.includes('Organization')),
  intentPages.every(page => page.html.includes('BreadcrumbList')),
  intentPages.every(page => page.html.includes('Official sources') || page.html.includes('Sources officielles')),
  Boolean(home?.includes('https://entrevoix-app.github.io/entrevoix-vitrine/entrevoix-waveform.png')),
  Boolean(home?.includes('/entrevoix-vitrine/entrevoix-waveform-64.png'))
]

if (assertions.some(assertion => !assertion)) throw new Error('Generated static SEO output is incomplete.')
console.log('static site verification passed')

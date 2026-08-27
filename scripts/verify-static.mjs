import { access, readFile } from 'node:fs/promises'

const root = new URL('../.output/public/', import.meta.url)
const files = [
  'index.html',
  'fr/index.html',
  'voice-dictation-mac/index.html',
  'fr/dictee-vocale-mac/index.html',
  'privacy/index.html',
  'fr/confidentialite/index.html',
  'download/index.html',
  'fr/telecharger/index.html',
  '404.html',
  'robots.txt',
  'sitemap.xml'
]
const siteUrl = 'https://entrevoix-app.github.io/entrevoix-vitrine'

for (const file of files) {
  await access(new URL(file, root))
}

const pages = {
  home: await readFile(new URL('index.html', root), 'utf8'),
  homeFr: await readFile(new URL('fr/index.html', root), 'utf8'),
  macDictation: await readFile(new URL('voice-dictation-mac/index.html', root), 'utf8'),
  macDictationFr: await readFile(new URL('fr/dictee-vocale-mac/index.html', root), 'utf8'),
  privacy: await readFile(new URL('privacy/index.html', root), 'utf8'),
  privacyFr: await readFile(new URL('fr/confidentialite/index.html', root), 'utf8'),
  download: await readFile(new URL('download/index.html', root), 'utf8'),
  downloadFr: await readFile(new URL('fr/telecharger/index.html', root), 'utf8')
}
const robots = await readFile(new URL('robots.txt', root), 'utf8')
const sitemap = await readFile(new URL('sitemap.xml', root), 'utf8')

function hasLink(html, attributes) {
  return [...html.matchAll(/<link\b[^>]*>/g)].some(([tag]) => Object.entries(attributes).every(([name, value]) => tag.includes(`${name}="${value}"`)))
}

const routePairs = [
  ['home', 'homeFr', '/', '/fr/'],
  ['macDictation', 'macDictationFr', '/voice-dictation-mac/', '/fr/dictee-vocale-mac/'],
  ['privacy', 'privacyFr', '/privacy/', '/fr/confidentialite/'],
  ['download', 'downloadFr', '/download/', '/fr/telecharger/']
]
const hasLocalizedMetadata = routePairs.every(([englishKey, frenchKey, englishPath, frenchPath]) => {
  const english = pages[englishKey]
  const french = pages[frenchKey]
  const alternates = [
    { rel: 'alternate', hreflang: 'en', href: `${siteUrl}${englishPath}` },
    { rel: 'alternate', hreflang: 'fr', href: `${siteUrl}${frenchPath}` },
    { rel: 'alternate', hreflang: 'x-default', href: `${siteUrl}${englishPath}` }
  ]

  return /<html\b[^>]*\blang="en"/.test(english)
    && /<html\b[^>]*\blang="fr"/.test(french)
    && hasLink(english, { rel: 'canonical', href: `${siteUrl}${englishPath}` })
    && hasLink(french, { rel: 'canonical', href: `${siteUrl}${frenchPath}` })
    && [english, french].every(page => alternates.every(attributes => hasLink(page, attributes)))
})
const expectedSitemapUrls = routePairs.flatMap(([, , englishPath, frenchPath]) => [`${siteUrl}${englishPath}`, `${siteUrl}${frenchPath}`])

const staticAssertions = {
  homeAssets: pages.home.includes('/entrevoix-vitrine/_nuxt/'),
  frenchHero: pages.homeFr.includes('Votre voix. Votre fournisseur. Votre texte.'),
  releaseDestination: pages.download.includes('https://github.com/entrevoix-app/entrevoix-macos/releases/latest'),
  privacyProof: pages.privacy.includes('do not silently fall back to a remote model'),
  frenchMeasurement: pages.downloadFr.includes('Un parcours mesurable sans surveillance'),
  localizedMetadata: hasLocalizedMetadata,
  robotsSitemap: robots.includes(`Sitemap: ${siteUrl}/sitemap.xml`),
  sitemapRoutes: !expectedSitemapUrls.some(url => !sitemap.includes(url))
}
const failedAssertions = Object.entries(staticAssertions)
  .filter(([, passed]) => !passed)
  .map(([name]) => name)

if (failedAssertions.length > 0) {
  throw new Error(`Generated pages do not expose the required stable localized routes and SEO metadata: ${failedAssertions.join(', ')}`)
}

console.log('static output verified')

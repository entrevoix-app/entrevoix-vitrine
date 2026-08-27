import { access, readFile } from 'node:fs/promises'

const root = new URL('../.output/public/', import.meta.url)
const files = ['index.html', 'fr/index.html', '404.html']
const siteUrl = 'https://entrevoix-app.github.io/entrevoix-vitrine'

for (const file of files) {
  await access(new URL(file, root))
}

const home = await readFile(new URL('index.html', root), 'utf8')
const french = await readFile(new URL('fr/index.html', root), 'utf8')

function hasLink(html, attributes) {
  return [...html.matchAll(/<link\b[^>]*>/g)].some(([tag]) => Object.entries(attributes).every(([name, value]) => tag.includes(`${name}="${value}"`)))
}

const hasEnglishToFrenchLink = /href="\/entrevoix-vitrine\/fr\/"[^>]*>[\s\S]{0,800}FR/.test(home)
const hasFrenchToEnglishLink = /href="\/entrevoix-vitrine\/"[^>]*>[\s\S]{0,800}EN/.test(french)
const sharedAlternateLinks = [
  { rel: 'alternate', hreflang: 'en', href: `${siteUrl}/` },
  { rel: 'alternate', hreflang: 'fr', href: `${siteUrl}/fr/` },
  { rel: 'alternate', hreflang: 'x-default', href: `${siteUrl}/` }
]
const hasReciprocalAlternates = [home, french].every(page => sharedAlternateLinks.every(attributes => hasLink(page, attributes)))
const hasSelfCanonicals = hasLink(home, { rel: 'canonical', href: `${siteUrl}/` })
  && hasLink(french, { rel: 'canonical', href: `${siteUrl}/fr/` })

if (!/<html\b[^>]*\blang="en"/.test(home) || !/<html\b[^>]*\blang="fr"/.test(french) || !home.includes('/entrevoix-vitrine/_nuxt/') || !french.includes('Votre voix. Vos mots. Votre contrôle.') || !hasEnglishToFrenchLink || !hasFrenchToEnglishLink || !hasReciprocalAlternates || !hasSelfCanonicals) {
  throw new Error('Generated pages do not expose the required stable localized routes and SEO metadata.')
}

console.log('static output verified')

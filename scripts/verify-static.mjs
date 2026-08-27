import { access, readFile } from 'node:fs/promises'

const root = new URL('../.output/public/', import.meta.url)
const files = ['index.html', 'fr/index.html', '404.html']

for (const file of files) {
  await access(new URL(file, root))
}

const home = await readFile(new URL('index.html', root), 'utf8')
const french = await readFile(new URL('fr/index.html', root), 'utf8')

const hasEnglishToFrenchLink = /href="\/entrevoix-vitrine\/fr"[^>]*>[\s\S]{0,800}FR/.test(home)
const hasFrenchToEnglishLink = /href="\/entrevoix-vitrine\/"[^>]*>[\s\S]{0,800}EN/.test(french)

if (!home.includes('/entrevoix-vitrine/_nuxt/') || !french.includes('Votre voix. Vos mots. Votre contrôle.') || !hasEnglishToFrenchLink || !hasFrenchToEnglishLink) {
  throw new Error('Generated pages do not contain the expected GitHub Pages assets and French content.')
}

console.log('static output verified')

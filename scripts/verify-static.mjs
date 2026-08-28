import { access, readFile } from 'node:fs/promises'

const root = new URL('../.output/public/', import.meta.url)
const paths = ['index.html', 'macos/index.html', 'iphone/index.html', 'comparatifs/dictee-apple/index.html', 'comparatifs/wispr-flow/index.html', 'telecharger/index.html']
const pages = await Promise.all(paths.map(async (path) => {
  await access(new URL(path, root))
  return readFile(new URL(path, root), 'utf8')
}))

if (pages.some(page => !page.includes('Entrevoix')) || !pages.some(page => page.includes('Sources officielles'))) throw new Error('Generated intent pages are incomplete.')
console.log('static output verified')

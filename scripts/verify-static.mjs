import { access, readFile } from 'node:fs/promises'

const root = new URL('../.output/public/', import.meta.url)
const paths = ['index.html', 'voice-dictation-mac/index.html', 'iphone/index.html', 'comparatifs/dictee-apple/index.html', 'comparatifs/wispr-flow/index.html', 'download/index.html']
const pages = await Promise.all(paths.map(async (path) => {
  await access(new URL(path, root))
  return readFile(new URL(path, root), 'utf8')
}))

if (pages.some(page => !page.includes('Entrevoix')) || !pages.some(page => page.includes('Official sources'))) throw new Error('Generated intent pages are incomplete.')
console.log('static output verified')

import { readFile } from 'node:fs/promises'

if (!process.argv.includes('--source')) throw new Error('Pass --source to verify the marketing-site source configuration.')

const [config, pages, sitemap] = await Promise.all([
  readFile(new URL('../nuxt.config.ts', import.meta.url), 'utf8'),
  readFile(new URL('../app/data/intent-pages.ts', import.meta.url), 'utf8'),
  readFile(new URL('../public/sitemap.xml', import.meta.url), 'utf8')
])
const required = ['/voice-dictation-mac/', '/iphone/', '/comparatifs/dictee-apple/', '/comparatifs/wispr-flow/', '/download/']
if (!required.every(route => config.includes(`'${route}'`) && sitemap.includes(route)) || !pages.includes('Informations vérifiées le 28 août 2026')) throw new Error('Marketing intent configuration is incomplete.')

console.log('marketing source verification passed')

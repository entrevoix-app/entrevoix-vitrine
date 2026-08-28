import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const mode = process.argv[2]
const root = process.cwd()

function assert(condition, message) {
  if (!condition) {
    throw new Error(message)
  }
}

function read(relativePath) {
  return readFileSync(resolve(root, relativePath), 'utf8')
}

if (mode === '--source') {
  const page = read('app/pages/index.vue')
  const styles = read('app/assets/css/main.css')
  const french = JSON.parse(read('i18n/locales/fr.json'))
  const english = JSON.parse(read('i18n/locales/en.json'))
  const requiredSections = [
    'landing.rapidProof',
    'landing.demo',
    'landing.benefits',
    'landing.useCases',
    'landing.workflow',
    'landing.privacy',
    'landing.comparison',
    'landing.trust',
    'landing.pricing',
    'landing.faq'
  ]

  assert(page.includes('<main id="main-content">'), 'main landmark is missing')
  assert(page.includes('landing.demo'), 'demonstration section is missing')
  assert(page.includes('<ol'), 'demonstration needs an ordered sequence')
  assert(page.includes('landing.demo.raw'), 'before-and-after transcript is missing')
  assert(styles.includes('prefers-reduced-motion'), 'reduced-motion protection is missing')

  for (const messages of [french, english]) {
    for (const path of requiredSections) {
      const value = path.split('.').reduce((current, key) => current?.[key], messages)
      assert(value, `missing ${path}`)
    }
  }

  console.log('landing source verification passed')
} else if (mode === '--generated') {
  const pages = ['.output/public/index.html', '.output/public/fr/index.html']

  for (const page of pages) {
    assert(existsSync(resolve(root, page)), `missing generated page: ${page}`)
    const html = read(page)
    assert(html.includes('dict'), `generated page is missing dictation content: ${page}`)
    assert(html.includes('Entrevoix'), `generated page is missing brand content: ${page}`)
  }

  console.log('landing static verification passed')
} else {
  throw new Error('use --source or --generated')
}

import { readFile } from 'node:fs/promises'

const packageJson = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'))
const nuxtConfig = await readFile(new URL('../nuxt.config.ts', import.meta.url), 'utf8')
const appConfig = await readFile(new URL('../app/app.config.ts', import.meta.url), 'utf8')
const [workflow, robots, sitemap, seo, intentComponent] = await Promise.all([
  readFile(new URL('../.github/workflows/release.yml', import.meta.url), 'utf8'),
  readFile(new URL('../public/robots.txt', import.meta.url), 'utf8'),
  readFile(new URL('../public/sitemap.xml', import.meta.url), 'utf8'),
  readFile(new URL('../app/composables/useLocalizedPageSeo.ts', import.meta.url), 'utf8'),
  readFile(new URL('../app/components/IntentLandingPage.vue', import.meta.url), 'utf8')
])

const assertions = [
  packageJson.dependencies.nuxt === '4.5.2',
  packageJson.dependencies['@nuxt/ui'] === '4.11.0',
  packageJson.dependencies['@nuxtjs/i18n'] === '10.6.0',
  packageJson.scripts.generate.includes('nuxt generate'),
  appConfig.includes('primary: \'blue\''),
  nuxtConfig.includes('preset: \'github_pages\''),
  nuxtConfig.includes('defaultLocale: \'en\''),
  nuxtConfig.includes('strategy: \'prefix_except_default\''),
  nuxtConfig.includes('detectBrowserLanguage: false'),
  nuxtConfig.includes('noScripts: true'),
  nuxtConfig.includes('componentDetection: true'),
  nuxtConfig.includes('\'/entrevoix-vitrine/\''),
  robots.includes('User-agent: OAI-SearchBot\nAllow: /'),
  robots.includes('User-agent: GPTBot\nDisallow: /'),
  sitemap.includes('https://entrevoix-app.github.io/entrevoix-vitrine/fr/'),
  seo.includes('\'SoftwareApplication\''),
  intentComponent.includes('\'BreadcrumbList\''),
  workflow.includes('workflow_dispatch:'),
  workflow.includes('Create and push the release tag'),
  workflow.includes('Create the GitHub Release'),
  workflow.includes('actions/deploy-pages@v5')
]

if (assertions.some(assertion => !assertion)) {
  throw new Error('Project configuration is incomplete.')
}

console.log('project configuration verified')

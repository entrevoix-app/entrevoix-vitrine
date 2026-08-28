import { readFile } from 'node:fs/promises'

const packageJson = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'))
const nuxtConfig = await readFile(new URL('../nuxt.config.ts', import.meta.url), 'utf8')
const appConfig = await readFile(new URL('../app/app.config.ts', import.meta.url), 'utf8')
const workflow = await readFile(new URL('../.github/workflows/release.yml', import.meta.url), 'utf8')

const assertions = [
  packageJson.dependencies.nuxt === '4.5.2',
  packageJson.dependencies['@nuxt/ui'] === '4.11.0',
  packageJson.dependencies['@nuxtjs/i18n'] === '10.6.0',
  packageJson.scripts.generate.includes('nuxt generate'),
  appConfig.includes('primary: \'blue\''),
  nuxtConfig.includes('preset: \'github_pages\''),
  nuxtConfig.includes('defaultLocale: \'fr\''),
  nuxtConfig.includes('strategy: \'prefix_except_default\''),
  nuxtConfig.includes('detectBrowserLanguage: false'),
  nuxtConfig.includes('\'/entrevoix-vitrine/\''),
  workflow.includes('workflow_dispatch:'),
  workflow.includes('Create and push the release tag'),
  workflow.includes('Create the GitHub Release'),
  workflow.includes('actions/deploy-pages@v5')
]

if (assertions.some(assertion => !assertion)) {
  throw new Error('Project configuration is incomplete.')
}

console.log('project configuration verified')

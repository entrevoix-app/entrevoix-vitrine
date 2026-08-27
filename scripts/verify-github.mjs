import { execFileSync } from 'node:child_process'
import { readFile } from 'node:fs/promises'

const repo = JSON.parse(execFileSync('gh', ['repo', 'view', 'entrevoix-app/entrevoix-vitrine', '--json', 'defaultBranchRef,visibility,url'], { encoding: 'utf8' }))
const workflow = await readFile(new URL('../.github/workflows/release.yml', import.meta.url), 'utf8')

if (repo.visibility !== 'PUBLIC' || repo.defaultBranchRef?.name !== 'main' || !workflow.includes('workflow_dispatch:') || !workflow.includes('actions/deploy-pages@v5')) {
  throw new Error('GitHub repository or release workflow is not configured as expected.')
}

console.log('GitHub repository verified')

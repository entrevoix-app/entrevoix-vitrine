import { execFileSync } from 'node:child_process'

const versionIndex = process.argv.indexOf('--version')
const version = process.argv[versionIndex + 1]
const repository = 'entrevoix-app/entrevoix-vitrine'

if (!version || !/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.test(version)) {
  throw new Error('Pass a release version with --version, for example 0.1.5.')
}

function command(commandName, args) {
  return execFileSync(commandName, args, { encoding: 'utf8' }).trim()
}

const localCommit = command('git', ['rev-parse', 'HEAD'])
const remoteMain = command('git', ['ls-remote', 'origin', 'refs/heads/main']).split(/\s+/)[0]
const remoteTag = command('git', ['ls-remote', 'origin', `refs/tags/v${version}`])
const release = JSON.parse(command('gh', ['release', 'view', `v${version}`, '--repo', repository, '--json', 'tagName,isDraft,isPrerelease,url']))
const runs = JSON.parse(command('gh', ['run', 'list', '--repo', repository, '--workflow', 'release.yml', '--commit', localCommit, '--json', 'status,conclusion,headSha,url']))
const successfulRun = runs.find(run => run.status === 'completed' && run.conclusion === 'success' && run.headSha === localCommit)

if (localCommit !== remoteMain || !remoteTag || release.tagName !== `v${version}` || release.isDraft || release.isPrerelease || !successfulRun) {
  throw new Error('The requested release is not published and deployed from the current main commit.')
}

console.log(`release publication verified: ${release.url}`)

# Entrevoix website

The public static website for Entrevoix, a privacy-conscious voice dictation app for Apple platforms. It uses Nuxt 4, Nuxt UI, and GitHub Pages.

## Local development

Use the Node version declared in `.nvmrc`, then install dependencies:

```sh
nvm use
npm install
npm run dev
```

Run the checks and preview the production-equivalent static output:

```sh
npm run lint
npm run typecheck
npm run generate
npm run verify:static
npm run preview
```

The English site is served at `/`; its French equivalent is at `/fr`.

## Release and deployment

The **Release and deploy GitHub Pages** workflow runs only from the Actions tab. Supply a SemVer version without `v` (for example `0.1.0`) and release notes. The workflow checks the current `main` branch, validates and generates the site, creates and pushes `v<version>`, creates the GitHub Release, then deploys `.output/public` to GitHub Pages.

The production URL is `https://entrevoix-app.github.io/entrevoix-vitrine/`.

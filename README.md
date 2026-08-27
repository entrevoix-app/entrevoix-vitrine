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

The English site is served at `/`; its French equivalent is at `/fr/`. Both
URLs always return a stable language: there is no browser-language redirect.

## Localized routes and SEO

English is the default international version and remains at the root. French
routes use the `/fr/` prefix. The stable route mapping lives in
`app/utils/localized-routes.ts`; use it for language selectors rather than
deriving a URL by string replacement. This prevents translated slugs from
breaking page-to-page language switching as the site gains new pages.

Every localized page must have a self-referencing canonical plus reciprocal
`hreflang="en"`, `hreflang="fr"`, and `hreflang="x-default"` links. Canonical
URLs use the production GitHub Pages URL so generated pages have one
unambiguous, indexable address per language.

The public journey has four localized page pairs: the home page, a targeted
macOS dictation page, a privacy proof page, and a download/onboarding page.
The latter sends visitors to the current GitHub Release and explains that
release download counts are aggregate while the app itself deliberately has no
usage telemetry. Keep `public/sitemap.xml`, `public/robots.txt`, the localized
route map, and `scripts/verify-marketing-site.mjs` aligned when adding a page.

## Release and deployment

The **Release and deploy GitHub Pages** workflow runs only from the Actions tab. Supply a SemVer version without `v` (for example `0.1.0`) and release notes. The workflow checks the current `main` branch, validates and generates the site, creates and pushes `v<version>`, creates the GitHub Release, then deploys `.output/public` to GitHub Pages.

The production URL is `https://entrevoix-app.github.io/entrevoix-vitrine/`.

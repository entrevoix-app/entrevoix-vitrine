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

Le site français est servi à la racine (`/`) et la version anglaise est
préfixée par `/en/`. Il n’y a pas de redirection selon la langue du navigateur.

## Localized routes and SEO

French is the default public version and uses the requested unprefixed route
tree (`/macos/`, `/fonctionnalites/.../`, `/comparatifs/.../`). The core English
pages are available under `/en/`. The stable route mapping lives in
`app/utils/localized-routes.ts`; use it for language selectors rather than
deriving a URL by string replacement. This prevents translated slugs from
breaking page-to-page language switching as the site gains new pages.

Every localized page must have a self-referencing canonical plus reciprocal
`hreflang="en"`, `hreflang="fr"`, and `hreflang="x-default"` links. Canonical
URLs use the production GitHub Pages URL so generated pages have one
unambiguous, indexable address per language.

The French public journey has dedicated pages for platforms, features, use
cases, comparisons, guides, pricing, privacy, security, help, and changelog.
Content for the intent pages lives in `app/data/intent-pages.ts`; every page
must retain a specific CTA, FAQ, and demonstration placeholder until a real,
verifiable demonstration is available. Keep `public/sitemap.xml`,
`public/robots.txt`, the route map, and `scripts/verify-intent-architecture.mjs`
aligned when adding a page.

## Release and deployment

The **Release and deploy GitHub Pages** workflow runs only from the Actions tab. Supply a SemVer version without `v` (for example `0.1.0`) and release notes. The workflow checks the current `main` branch, validates and generates the site, creates and pushes `v<version>`, creates the GitHub Release, then deploys `.output/public` to GitHub Pages.

The production URL is `https://entrevoix-app.github.io/entrevoix-vitrine/`.

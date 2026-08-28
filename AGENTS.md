# Repository Guidelines

## Project Structure & Module Organization

This repository hosts Entrevoix’s static public website, built with Nuxt and Nuxt UI for GitHub Pages. Keep application code in `app/`: pages in `app/pages/`, reusable elements in `app/components/`, layouts in `app/layouts/`, and styles in `app/assets/css/`. Store directly served files in `public/`. Keep configuration at the root, release checks in `scripts/`, and deployment automation in `.github/workflows/`.

Organize page-specific components beside their feature when appropriate. Prefer Nuxt’s file-based routing over manually maintained route definitions.

### Localisation and route architecture

English is the canonical, default language. It is served without a locale prefix; French is served under `/fr/`. This is a product decision, not a per-page preference: do not change `defaultLocale: 'en'` or `strategy: 'prefix_except_default'` in `nuxt.config.ts` unless the product owner explicitly requests a migration.

Keep the localized route pairs aligned. The established routes are `/` and `/fr/`, `/voice-dictation-mac/` and `/fr/dictee-vocale-mac/`, `/privacy/` and `/fr/confidentialite/`, and `/download/` and `/fr/telecharger/`. New intent pages use their English path as the default route and the same path under `/fr/` for French (for example `/comparatifs/wispr-flow/` and `/fr/comparatifs/wispr-flow/`). Add both paths to Nuxt i18n page metadata and Nitro prerender routes.

Use `app/utils/localized-routes.ts` and the `useLocalizedPageSeo` composable for internal links and page metadata. Every localized page must have a self-canonical URL plus reciprocal `en` and `fr` `hreflang` alternates. Do not hard-code a locale prefix in a component when a localized helper exists.

Intent landing-page content is centralized in `app/data/intent-pages.ts` and rendered by `app/components/IntentLandingPage.vue`; route files should remain thin wrappers. A new page is warranted only for a genuinely different search intent, promise, audience, or demonstration. Do not create interchangeable profession- or keyword-variant pages merely to target query permutations. Each page must have its own copy, relevant CTA, FAQ, and media or an explicit placeholder when the demonstration does not yet exist.

Comparison pages are commercial content and must remain factual, dated, and balanced. Verify competitors’ features and pricing from official sources, cite those sources, and state Entrevoix’s real limitations. Never invent claims, comparisons, testimonials, product demos, or pricing.

## Build, Test, and Development Commands

Use npm unless the repository later declares another package manager:

```sh
nvm use             # select the Node version in .nvmrc
npm install         # install dependencies
npm run dev         # run the local Nuxt development server
npm run generate    # pre-render the static site into .output/public
npm run preview     # serve the generated output locally
npm run lint        # run configured lint checks
npm run typecheck   # run Nuxt and TypeScript checks
npm run verify:static # check generated static-site expectations
npm run verify:project # check repository-wide release expectations
```

Run `npm run lint`, `npm run typecheck`, and `npm run generate` before submitting changes that affect routes, content, assets, or Nuxt configuration. For localization or intent-page changes, also run `node scripts/verify-localization.mjs --source`, `node scripts/verify-intent-architecture.mjs --source`, `node scripts/verify-intent-architecture.mjs --content`, `node scripts/verify-intent-architecture.mjs --generated`, `npm run verify:static`, and `npm run verify:project` as applicable. Deploy `.output/public`, never the source tree or a server-rendered build. Keep `.nvmrc`, the `engines` field, and the release workflow on the same Node version.

## Coding Style & Naming Conventions

Write Vue single-file components with `<script setup lang="ts">`. Use PascalCase component filenames (`FeatureCard.vue`), camelCase variables and composables (`useContactForm`), and kebab-case route filenames (`privacy-policy.vue`). Use two-space indentation, TypeScript for new logic, and Nuxt UI components before writing custom equivalents. Preserve responsive behavior and semantic HTML; supply accessible names for interactive controls and meaningful `alt` text for images.

## Testing Guidelines

Add tests when a test setup is introduced, named after the unit under test (for example, `FeatureCard.test.ts`). Until then, verify with `npm run generate`, inspect desktop and mobile widths, and directly navigate to every new route in both English and French in the generated site. Check that navigation and CTAs preserve the active locale, and inspect the generated HTML for the expected canonical and `hreflang` links.

## GitHub Pages & Configuration

Configure Nuxt for static generation with the production base URL so assets and links work at `https://<owner>.github.io/<repository>/`. Any routable page must be included in the Nitro prerender configuration and, when public, in `public/sitemap.xml` with its English and French URLs. Keep secrets out of the repository. Use `public/` for files that need stable URLs.

## Commit & Pull Request Guidelines

Use concise imperative Conventional Commit-style subjects, such as `feat: add iPad landing section` or `fix: use GitHub Pages base URL`. Keep commits focused. Pull requests should state the visible change, verification (including `npm run generate`), related issues, and screenshots for visual changes. Call out deployment, routing, dependency, or configuration changes.

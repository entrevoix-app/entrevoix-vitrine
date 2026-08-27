# Repository Guidelines

## Project Structure & Module Organization

This repository hosts Entrevoix’s static public website, built with Nuxt and Nuxt UI for GitHub Pages. Keep application code in `app/`: pages in `app/pages/`, reusable elements in `app/components/`, layouts in `app/layouts/`, and styles in `app/assets/css/`. Store directly served files in `public/`. Keep configuration at the root and deployment automation in `.github/workflows/`.

Organize page-specific components beside their feature when appropriate. Prefer Nuxt’s file-based routing over manually maintained route definitions.

## Build, Test, and Development Commands

Use npm unless the repository later declares another package manager:

```sh
nvm use             # select the Node version in .nvmrc
npm install         # install dependencies
npm run dev         # run the local Nuxt development server
npm run generate    # pre-render the static site into .output/public
npm run preview     # serve the generated output locally
npm run lint        # run configured lint checks
```

Run `npm run generate` before submitting changes that affect routes, content, assets, or Nuxt configuration. Deploy `.output/public`, never the source tree or a server-rendered build. Keep `.nvmrc`, the `engines` field, and the release workflow on the same Node version.

## Coding Style & Naming Conventions

Write Vue single-file components with `<script setup lang="ts">`. Use PascalCase component filenames (`FeatureCard.vue`), camelCase variables and composables (`useContactForm`), and kebab-case route filenames (`privacy-policy.vue`). Use two-space indentation, TypeScript for new logic, and Nuxt UI components before writing custom equivalents. Preserve responsive behavior and semantic HTML; supply accessible names for interactive controls and meaningful `alt` text for images.

## Testing Guidelines

Add tests when a test setup is introduced, named after the unit under test (for example, `FeatureCard.test.ts`). Until then, verify with `npm run generate`, inspect desktop and mobile widths, and directly navigate to each new route in the generated site.

## GitHub Pages & Configuration

Configure Nuxt for static generation with the production base URL so assets and links work at `https://<owner>.github.io/<repository>/`. Keep secrets out of the repository. Use `public/` for files that need stable URLs.

## Commit & Pull Request Guidelines

Use concise imperative Conventional Commit-style subjects, such as `feat: add iPad landing section` or `fix: use GitHub Pages base URL`. Keep commits focused. Pull requests should state the visible change, verification (including `npm run generate`), related issues, and screenshots for visual changes. Call out deployment, routing, dependency, or configuration changes.

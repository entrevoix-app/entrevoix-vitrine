# Gates: localized home page architecture

OWNS: GATES.md, nuxt.config.ts, app/pages/index.vue, app/utils/**, scripts/verify-localization.mjs, scripts/verify-static.mjs, README.md

Scope: serve stable English and French home-page URLs with reciprocal localized SEO metadata and exact language navigation.

- [x] G0: this ledger has mechanically valid, fail-capable checks
  CHECK: node /Users/d9beud/.agents/skills/unlazy/scripts/gate-lint.mjs GATES.md
  EXPECT: LINT OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/d9beud/Documents/Repositories/entrevoix/entrevoix-vitrine; path=546bd1958897/23 entries; EXPECT=matched; output-sha256=48630b7361dd44ee870917b12c3d19b9d7bdea738aaca16bb04d4cab83b772d2; output-bytes=8

- [x] G1: source declares a stable locale route map and reciprocal SEO configuration
  CHECK: node scripts/verify-localization.mjs --source
  EXPECT: localized source verification passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/d9beud/Documents/Repositories/entrevoix/entrevoix-vitrine; path=546bd1958897/23 entries; EXPECT=matched; output-sha256=d68c9e1eb29aa540c1af1a3d899514f9f11c3c1e68b9a9c10c815047dd5bbc19; output-bytes=37

- [x] G2: generated GitHub Pages output exposes distinct localized pages with reciprocal canonicals, hreflang metadata, and exact language links
  CHECK: npm run generate && npm run verify:static
  EXPECT: static output verified
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/d9beud/Documents/Repositories/entrevoix/entrevoix-vitrine; path=546bd1958897/23 entries; EXPECT=matched; output-sha256=084e910b978d4574fcbddadcec10d59a168ed303718c2101530e68827d89f549; output-bytes=3643

- [x] G3: the localized implementation passes linting and TypeScript validation
  CHECK: npm run lint && npm run typecheck && node -e "console.log('localized quality checks passed')"
  EXPECT: localized quality checks passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/d9beud/Documents/Repositories/entrevoix/entrevoix-vitrine; path=546bd1958897/23 entries; EXPECT=matched; output-sha256=8ad4de0daa35d13e8f23a95b045de94fae705bdbf244469e8386f1507e91db29; output-bytes=304

- [x] G4: the existing GitHub Pages project configuration remains valid
  CHECK: npm run verify:project
  EXPECT: project configuration verified
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/d9beud/Documents/Repositories/entrevoix/entrevoix-vitrine; path=546bd1958897/23 entries; EXPECT=matched; output-sha256=5f6f7fce60fb1f64635ef7bf321ad3637a423a1b23fe6f0d494d6aa7bab0304b; output-bytes=84

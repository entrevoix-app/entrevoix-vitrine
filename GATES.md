# Gates: searchable Entrevoix website

OWNS: GATES.md, nuxt.config.ts, app/components/**, app/pages/**, app/utils/**, i18n/locales/**, public/robots.txt, public/sitemap.xml, scripts/verify-marketing-site.mjs, scripts/verify-static.mjs, scripts/verify-release.mjs, README.md

Scope: publish localized, searchable pages that explain Entrevoix, substantiate its privacy model, lead macOS visitors to a transparent download and first-dictation path, and release the result as v0.1.5.

- [x] G0: this ledger has mechanically valid, fail-capable checks
  CHECK: node /Users/d9beud/.agents/skills/unlazy/scripts/gate-lint.mjs GATES.md
  EXPECT: LINT OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/d9beud/Documents/Repositories/entrevoix/entrevoix-vitrine; path=546bd1958897/23 entries; EXPECT=matched; output-sha256=48630b7361dd44ee870917b12c3d19b9d7bdea738aaca16bb04d4cab83b772d2; output-bytes=8

- [x] G1: source defines every localized acquisition, proof, and download route with reciprocal SEO metadata and factual download guidance
  CHECK: node scripts/verify-marketing-site.mjs --source
  EXPECT: marketing source verification passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/d9beud/Documents/Repositories/entrevoix/entrevoix-vitrine; path=546bd1958897/23 entries; EXPECT=matched; output-sha256=f75c61c86c1ba172e9ca745a9ffb463fd8060fcd72992631dbf7438f8dfb880c; output-bytes=37

- [x] G2: generated GitHub Pages output exposes indexable localized pages, sitemap, robots policy, and the release destination
  CHECK: npm run generate && npm run verify:static
  EXPECT: static output verified
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/d9beud/Documents/Repositories/entrevoix/entrevoix-vitrine; path=546bd1958897/23 entries; EXPECT=matched; output-sha256=7b867236809434b401e1273c4a3c73e26d7b7ec367630b8a7b7d79f00daa24d6; output-bytes=4881

- [x] G3: the website passes linting and TypeScript validation
  CHECK: npm run lint && npm run typecheck && node -e "console.log('marketing quality checks passed')"
  EXPECT: marketing quality checks passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/d9beud/Documents/Repositories/entrevoix/entrevoix-vitrine; path=546bd1958897/23 entries; EXPECT=matched; output-sha256=dab743d72e0db4f7b6c6b2872d70b4fb3fa258ffaa33835c8d6374c58b75e00a; output-bytes=304

- [x] G4: GitHub has released and deployed v0.1.5 from its tagged release commit
  CHECK: node scripts/verify-release.mjs --version 0.1.5
  EXPECT: release publication verified
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/d9beud/Documents/Repositories/entrevoix/entrevoix-vitrine; path=546bd1958897/23 entries; EXPECT=matched; output-sha256=ac3c7028bf57ed037a1d8ff9ec08c0192ba863c1feb919484775efaa444c53a5; output-bytes=101

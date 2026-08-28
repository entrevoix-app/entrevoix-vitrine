# Gates: landing page narrative

OWNS: GATES.md, app/pages/index.vue, i18n/locales/en.json, i18n/locales/fr.json, scripts/verify-landing-page.mjs

Scope: turn the localized Entrevoix home page into a complete, factual conversion page centred on an accessible dictation demonstration.

- [x] G0: this ledger contains valid, fail-capable outcome checks
  CHECK: node /Users/d9beud/.agents/skills/unlazy/scripts/gate-lint.mjs GATES.md
  EXPECT: LINT OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/d9beud/Documents/Repositories/entrevoix/entrevoix-vitrine; path=546bd1958897/23 entries; EXPECT=matched; output-sha256=45f2f0b23659d603aebd358a717e9093af5a69c8ff812ab8199510941e171ecc; output-bytes=150

- [x] G1: both localized source messages define the complete twelve-part landing-page narrative
  CHECK: node scripts/verify-landing-page.mjs --source
  EXPECT: landing source verification passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/d9beud/Documents/Repositories/entrevoix/entrevoix-vitrine; path=546bd1958897/23 entries; EXPECT=matched; output-sha256=95b1131f43f901f0d48dd3a80046a514c05b8b6bc38b7cc05ce59cf9d61b066c; output-bytes=35

- [x] G2: the generated GitHub Pages output includes the redesigned English and French home pages
  CHECK: npm run generate && node scripts/verify-landing-page.mjs --generated
  EXPECT: landing static verification passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/d9beud/Documents/Repositories/entrevoix/entrevoix-vitrine; path=546bd1958897/23 entries; EXPECT=matched; output-sha256=d9acb1f873359a561592f3a5e1bfffe76aa81d92c1abb4ea7a2ce0def0029b21; output-bytes=4844

- [x] G3: the Vue page and its localized message data pass project quality checks
  CHECK: npm run lint && npm run typecheck && node -e "console.log('landing quality verification passed')"
  EXPECT: landing quality verification passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/d9beud/Documents/Repositories/entrevoix/entrevoix-vitrine; path=546bd1958897/23 entries; EXPECT=matched; output-sha256=662402737c2450c92a4edb67b3478fd8d7039c32eea60c013fbe9c1eac077ed6; output-bytes=308

- [x] G4: the demonstration remains understandable without autoplaying motion or an unavailable media asset
  EVIDENCE: manual review at 1440×900 and 390×844 in the local Nuxt page; the hero transcript panel, six-step semantic sequence, and text-only raw/result comparison remained legible, with no video or autoplay dependency

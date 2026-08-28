# Gates: architecture de contenu par intention

OWNS: GATES.md, nuxt.config.ts, app/components/**, app/data/**, app/pages/**, app/utils/localized-routes.ts, i18n/locales/**, public/sitemap.xml, scripts/verify-intent-architecture.mjs, scripts/verify-project.mjs, scripts/verify-marketing-site.mjs, scripts/verify-static.mjs

Scope: publier les pages françaises distinctes demandées, avec des contenus, CTA, FAQ et espaces de démonstration adaptés à chaque intention.

- [x] G0: le registre définit des contrôles d’aboutissement exécutables
  CHECK: node /Users/d9beud/.agents/skills/unlazy/scripts/gate-lint.mjs GATES.md
  EXPECT: LINT OK
  EVIDENCE: 2026-08-28; gate-lint exited 0 with “LINT OK”.

- [x] G1: les dix-huit URL françaises demandées sont déclarées, prérendues et présentes dans le sitemap
  CHECK: node scripts/verify-intent-architecture.mjs --source
  EXPECT: intent source verification passed
  EVIDENCE: 2026-08-28; verify-intent-architecture --source exited 0 with the expected success marker.

- [x] G2: chaque page d’intention porte un CTA, une FAQ et un emplacement de démonstration propre; les comparatifs portent leur date et leurs sources
  CHECK: node scripts/verify-intent-architecture.mjs --content
  EXPECT: intent content verification passed
  EVIDENCE: 2026-08-28; verify-intent-architecture --content exited 0 with the expected success marker.

- [x] G3: le site généré expose toutes les URL françaises ciblées
  CHECK: npm run generate && node scripts/verify-intent-architecture.mjs --generated
  EXPECT: intent generated verification passed
  EVIDENCE: 2026-08-28; generate and verify-intent-architecture --generated exited 0 with the expected success marker.

- [x] G4: le code, les types et les contrôles de projet passent
  CHECK: npm run lint && npm run typecheck && npm run verify:project
  EXPECT: project configuration verified
  EVIDENCE: 2026-08-28; lint, typecheck and verify:project all exited 0; project marker matched.

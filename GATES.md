# Gates: socle SEO on-page, technique et GEO

OWNS: GATES.md, nuxt.config.ts, app/components/**, app/composables/**, app/data/**, app/pages/**, app/utils/**, public/robots.txt, public/sitemap.xml, scripts/verify-marketing-site.mjs, scripts/verify-static.mjs, scripts/verify-project.mjs

Scope: rendre le site statique localisé techniquement indexable, sémantiquement complet et honnête pour les moteurs de recherche classiques et génératifs.

- [x] G0: le registre définit des contrôles d’aboutissement exécutables
  CHECK: node /Users/d9beud/.agents/skills/unlazy/scripts/gate-lint.mjs GATES.md
  EXPECT: LINT OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/d9beud/Documents/Repositories/entrevoix/entrevoix-vitrine; path=67c59ddb66ed/23 entries; EXPECT=matched; output-sha256=48630b7361dd44ee870917b12c3d19b9d7bdea738aaca16bb04d4cab83b772d2; output-bytes=8

- [x] G1: les pages principales portent des métadonnées localisées cohérentes, une canonique et des alternates hreflang réciproques
  CHECK: node scripts/verify-marketing-site.mjs --source
  EXPECT: marketing source verification passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/d9beud/Documents/Repositories/entrevoix/entrevoix-vitrine; path=67c59ddb66ed/23 entries; EXPECT=matched; output-sha256=f75c61c86c1ba172e9ca745a9ffb463fd8060fcd72992631dbf7438f8dfb880c; output-bytes=37

- [x] G2: le robots.txt autorise l’indexation recherchée tout en séparant OAI-SearchBot et GPTBot, et le sitemap énumère les URL canoniques localisées
  CHECK: node scripts/verify-project.mjs
  EXPECT: project configuration verified
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/d9beud/Documents/Repositories/entrevoix/entrevoix-vitrine; path=67c59ddb66ed/23 entries; EXPECT=matched; output-sha256=2afa9d40c6a33080f7a84558066058c5c36d5286cb35db17f0096b636885dae8; output-bytes=31

- [x] G3: le site pré-rendu contient le contenu et les données structurées essentiels sans nécessiter une interaction JavaScript
  CHECK: npm run generate && npm run verify:static
  EXPECT: static site verification passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/d9beud/Documents/Repositories/entrevoix/entrevoix-vitrine; path=67c59ddb66ed/23 entries; EXPECT=matched; output-sha256=49a2fac67b9993fd9003da9bc3a7acaec51328f505d7fa424ddf82ddab505e3d; output-bytes=11664

- [x] G4: les vérifications de style, de types et de configuration restent vertes
  CHECK: npm run lint && npm run typecheck && npm run verify:project
  EXPECT: project configuration verified
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/d9beud/Documents/Repositories/entrevoix/entrevoix-vitrine; path=67c59ddb66ed/23 entries; EXPECT=matched; output-sha256=df5810e1e1a55ea1168170880da256869ec46c6f3bb37eaabe2f39ea7d6f37fd; output-bytes=356

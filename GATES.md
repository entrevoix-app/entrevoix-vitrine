# Gates: corrections Lighthouse

OWNS: GATES.md, nuxt.config.ts, app/assets/css/**, app/components/**, app/pages/**, public/entrevoix-waveform-64.png, scripts/verify-static.mjs, scripts/verify-project.mjs

Scope: corriger les défauts de contraste et réduire les ressources inutiles révélés par l’audit Lighthouse mobile de la page d’accueil.

- [x] G0: le registre définit des contrôles d’aboutissement exécutables
  CHECK: node /Users/d9beud/.agents/skills/unlazy/scripts/gate-lint.mjs GATES.md
  EXPECT: LINT OK
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/d9beud/Documents/Repositories/entrevoix/entrevoix-vitrine; path=67c59ddb66ed/23 entries; EXPECT=matched; output-sha256=651d376da9258c7361dab6eab597e455ed92b643c016b570616cfda581c35ce9; output-bytes=150

- [x] G1: les contrôles Lighthouse de contraste ne signalent plus la page d’accueil
  EVIDENCE: Lighthouse 13.4.1 dans Chrome, accueil local en profil mobile : accessibilité 100 et aucun audit de contraste en échec ; profil desktop : accessibilité 100.

- [x] G2: le site généré ne charge aucun script client, limite sa feuille de style et emploie une image compacte pour le logo de navigation
  CHECK: npm run generate && node scripts/verify-static.mjs
  EXPECT: static site verification passed
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/d9beud/Documents/Repositories/entrevoix/entrevoix-vitrine; path=67c59ddb66ed/23 entries; EXPECT=matched; output-sha256=232e17f9f3e20be3684b9d3717be7a93ea568d9a32ced0504684425166706b34; output-bytes=11677

- [x] G3: les vérifications de style, de types et de configuration restent vertes
  CHECK: npm run lint && npm run typecheck && npm run verify:project
  EXPECT: project configuration verified
  EVIDENCE: exit=0; shell=/bin/sh; cwd=/Users/d9beud/Documents/Repositories/entrevoix/entrevoix-vitrine; path=67c59ddb66ed/23 entries; EXPECT=matched; output-sha256=06ec036801a31fae3b41bdf9bcdfcc348902efed79b73f55cc18c5d74f8435bc; output-bytes=423

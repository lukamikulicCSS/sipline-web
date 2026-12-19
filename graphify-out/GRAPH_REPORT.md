# Graph Report - sipline  (2026-12-18)

## Corpus Check
- Corpus is ~28,769 words - fits in a single context window. You may not need a graph.

## Summary
- 499 nodes · 1090 edges · 27 communities (26 shown, 1 thin omitted)
- Extraction: 90% EXTRACTED · 9% INFERRED · 0% AMBIGUOUS · INFERRED: 102 edges (avg confidence: 0.93)
- Token cost: 432,418 input · 0 output

## Community Hubs (Navigation)
- Project Config & Dependencies
- Emporia Catalog Products
- 3D Bottle & Liquid Scene
- Rio & McCarter Products
- Brand Data & Emporia Packshots
- Home Page & Pour Hero
- Master Prompt Design Concepts
- Strings, Base Layout & Contact
- Form API & Deployment
- Body&Future Products
- Client TODOs & Media Credits
- Mindo Coffee Products
- Brand Page Routing
- Waka & Age Gate
- Client Animation Runtime
- About, Brands & CTA Views
- Routes, Header & Privacy
- Partner & Brand Forms
- Brand Index & Kinetic Word
- Footer, Logo & Wave
- TypeScript Config
- Partner CTA & Brand Pages
- Rodeo & Company Profile
- Sipline Logo & OG Imagery
- How We Work Section
- Tech Stack & Phases

## God Nodes (most connected - your core abstractions)
1. `Sipline katalog proizvoda (PDF)` - 76 edges
2. `Emporia — Carski vinogradi` - 64 edges
3. `CLAUDE.md — MASTER PROMPT Sipline web stranica` - 54 edges
4. `Rio — McCarter` - 38 edges
5. `Body&Future — McCarter` - 26 edges
6. `Waka (18+, informativno)` - 26 edges
7. `Mindo Ice Coffee To Go` - 25 edges
8. `Lang` - 23 edges
9. `t()` - 22 edges
10. `README.md — Sipline web stranica` - 20 edges

## Surprising Connections (you probably didn't know these)
- `../../assets/sipline.svg?raw` --semantically_similar_to--> `Sipline logo: wordmark with wave underline (public)`  [INFERRED] [semantically similar]
  src/assets/sipline.svg?raw → public/images/logos/sipline.svg
- `Emporia logo: crowned lady with a fan in a black circle, no wordmark` --conceptually_related_to--> `Emporia — Carski vinogradi`  [EXTRACTED]
  public/images/logos/emporia.png → CLAUDE.md
- `Emporia Aria packshot (p06)` --conceptually_related_to--> `Emporia — Carski vinogradi`  [EXTRACTED]
  public/images/products/p06.webp → CLAUDE.md
- `Emporia Žilavka Limited Edition 024 packshot (p08)` --conceptually_related_to--> `Emporia — Carski vinogradi`  [EXTRACTED]
  public/images/products/p08.webp → CLAUDE.md
- `Emporia White Mist Cuvée packshot (p09)` --conceptually_related_to--> `Emporia — Carski vinogradi`  [EXTRACTED]
  public/images/products/p09.webp → CLAUDE.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Sipline portfelj od 6 brendova** — claude_emporia, claude_rio, claude_body_and_future, claude_mindo, claude_rodeo, claude_waka [EXTRACTED 1.00]
- **Tok: 3D boca → Blender sekvenca → valovita linija** — claude_prolijevanje, claude_3d_boca, claude_blender_sekvenca, claude_sip_line [EXTRACTED 1.00]
- **Waka: pravna i dobna ograničenja** — claude_waka, claude_age_gate, todo_assets_pravna_provjera, public_robots_waka_disallow [INFERRED 0.95]
- **McCarter asortiman (Rio + Body&Future)** — public_catalog_sipline_katalog_mccarter, public_catalog_sipline_katalog_mccarter_aloe_vera, public_catalog_sipline_katalog_rio_vitamin_h2o, public_catalog_sipline_katalog_rio_nata_de_coco, public_catalog_sipline_katalog_rio_vocni_sokovi_0_2_l_twa, public_catalog_sipline_katalog_body_future_biljni_napici_1_l_tpa, public_catalog_sipline_katalog_body_future_100_complete_food_0_4_l_pet [EXTRACTED 1.00]
- **Emporia Žilavka in three bottle sizes** — public_images_products_p03, public_images_products_p04, public_images_products_p05 [INFERRED 0.95]
- **Emporia Blatina in three bottle sizes** — public_images_products_p11, public_images_products_p12, public_images_products_p13 [INFERRED 0.95]
- **Emporia wooden gift boxes** — public_images_products_p23, public_images_products_p24, public_images_products_p25, public_images_products_p26, public_images_products_p27 [EXTRACTED 1.00]

## Communities (27 total, 1 thin omitted)

### Community 0 - "Project Config & Dependencies"
Cohesion: 0.05
Nodes (54): dependencies, astro@^7.5.2, @astrojs/react@^7.1.10, @astrojs/sitemap@^3.7.8, @fontsource/instrument-serif@^5.3.1, @fontsource-variable/fraunces@^5.3.2, @fontsource-variable/inter-tight@^5.3.1, @fontsource-variable/manrope@^5.3.2 (+46 more)

### Community 1 - "Emporia Catalog Products"
Cohesion: 0.12
Nodes (38): Emporia — Carski vinogradi, Sipline katalog proizvoda (PDF), Blatina kvalitetna 0,187 l, Blatina kvalitetna 0,75 l, Blatina kvalitetna 1 l, Blatina Limited Edition 0,75 l, Carski vinogradi Mostar, Emporia Aria 0,75 l (+30 more)

### Community 2 - "3D Bottle & Liquid Scene"
Cohesion: 0.11
Nodes (35): 3D boca, etiketa i mlaz (vlasništvo projekta), Proceduralna 3D boca i shader mlaz, three, BOTTLE_H, LABEL, makeCapsuleGeometry(), makeFoilNormal(), makeGlassGeometry() (+27 more)

### Community 3 - "Rio & McCarter Products"
Cohesion: 0.09
Nodes (33): Rio — McCarter, Aloe Vera Jagoda 0,5 l PET, Aloe Vera Original 0,5 l PET, McCarter, McCarter Aloe Vera, Rio Aloe Vera Mango 0,4 l PET, Rio Aloe Vera Original 0,4 l PET, Rio Fruitmix 0,2 l (+25 more)

### Community 4 - "Brand Data & Emporia Packshots"
Cohesion: 0.08
Nodes (22): Emporia logo: crowned lady with a fan in a black circle, no wordmark, Emporia Aria packshot (p06), Emporia Žilavka Limited Edition 024 packshot (p08), Emporia White Mist Cuvée packshot (p09), Emporia Rosé Saumon packshot (p10), Emporia Blatina 0.75 l packshot (p12), Emporia Sonata packshot (p14), Emporia Blatina Limited Edition 019 packshot (p15) (+14 more)

### Community 5 - "Home Page & Pour Hero"
Cohesion: 0.10
Nodes (16): cards, list, order, Props, s, Props, s, frames (+8 more)

### Community 6 - "Master Prompt Design Concepts"
Cohesion: 0.18
Nodes (16): CLAUDE.md — MASTER PROMPT Sipline web stranica, Animacijski sustav (GSAP, Lenis, easing „sip”), Pozadinski video loopovi, Blender sekvenca prolijevanja, Hosting: Cloudflare Pages + R2, i18n HR/EN routing, Kako radimo (3 koraka), PDF katalog bez cijena (+8 more)

### Community 7 - "Strings, Base Layout & Contact"
Cohesion: 0.13
Nodes (13): Props, s, COMPANY, en, hr, strings, t(), Props (+5 more)

### Community 8 - "Form API & Deployment"
Cohesion: 0.22
Nodes (18): onRequestPost(), onRequestPost(), base, BrandSchema, Env, esc(), json(), PagesFunction (+10 more)

### Community 9 - "Body&Future Products"
Cohesion: 0.14
Nodes (20): Body&Future — McCarter, Body&Future 100% Complete Food 0,4 l PET, Body&Future 100% Complete Food Blueberry, Body&Future 100% Complete Food Choco, Body&Future 100% Complete Food Vanilla, Body&Future Almond 1 l, Body&Future biljni napici 1 l TPA, Body&Future Cacao 1 l (+12 more)

### Community 10 - "Client TODOs & Media Credits"
Cohesion: 0.11
Nodes (20): Brojke (feature flag SHOW_NUMBERS), Carski vinogradi / Imperial Vineyards, Mostar, Kontakt, McCarter (Slovačka), Nazovi / WhatsApp (sekundarni CTA), O nama, MEDIA_CREDITS.md — Izvori medija, Logotipi brendova (materijal klijenta) (+12 more)

### Community 11 - "Mindo Coffee Products"
Cohesion: 0.15
Nodes (20): Mindo Ice Coffee To Go, Mindo Cappuccino 230 ml, Mindo Cappuccino Carton Can 235 ml, Mindo Caramel Frappé Carton Can 235 ml, Mindo Carton Can 235 ml, Mindo Espresso 230 ml, Mindo Espresso Carton Can 235 ml, Mindo Latte Macchiato 230 ml (+12 more)

### Community 12 - "Brand Page Routing"
Cohesion: 0.12
Nodes (15): Brand, brands, getBrand(), giftBoxes, brand, brand, bar, ctaTitle (+7 more)

### Community 13 - "Waka & Age Gate"
Cohesion: 0.15
Nodes (18): Age gate 18+, SEO strategija, Waka (18+, informativno), RELX, Waka 600 puffs, Waka Blueberry Raspberry, Waka Fresh Peach, Waka Pink Lemonade (+10 more)

### Community 14 - "Client Animation Runtime"
Cohesion: 0.24
Nodes (15): boot(), finePointer(), hooks, initAgeGate(), initHeader(), initLenis(), initPointer(), initReveals() (+7 more)

### Community 15 - "About, Brands & CTA Views"
Cohesion: 0.13
Nodes (8): Props, s, Props, cities, Props, s, Props, s

### Community 16 - "Routes, Header & Privacy"
Cohesion: 0.16
Nodes (9): nav, Props, s, LANGS, map, other(), RouteKey, Props (+1 more)

### Community 17 - "Partner & Brand Forms"
Cohesion: 0.16
Nodes (7): Props, Lang, icons, Props, s, Props, s

### Community 18 - "Brand Index & Kinetic Word"
Cohesion: 0.17
Nodes (9): list, order, Props, s, sec, letters, Props, root (+1 more)

### Community 19 - "Footer, Logo & Wave"
Cohesion: 0.20
Nodes (6): Props, s, year, html, Props, Props

### Community 20 - "TypeScript Config"
Cohesion: 0.20
Nodes (9): astro/tsconfigs/strict, compilerOptions, baseUrl, jsx, jsxImportSource, paths, exclude, extends (+1 more)

### Community 21 - "Partner CTA & Brand Pages"
Cohesion: 0.32
Nodes (8): Real-time 3D boca, Brend stranice s akcentnom bojom brenda, Emporia Deep Red Cuvée, Hero (početna), Postanite partner (obrazac i glavni CTA), Privatnost i privola, Originalna grafika etikete Emporia Deep Red Cuvée, Politika privatnosti (nacrt)

### Community 22 - "Rodeo & Company Profile"
Cohesion: 0.25
Nodes (8): Naši brendovi (asimetrična mreža), Rodeo, SIPLINE d.o.o., Veleprodajni kupci (trgovine i HoReCa), Rodeo energetski napitak 250 ml, Rodeo Energy Drink Original, orange can with bronco rider packshot (p57), Logotipi Rodeo i Waka, Opis brenda Rodeo (placeholder)

### Community 23 - "Sipline Logo & OG Imagery"
Cohesion: 0.40
Nodes (5): Sipline favicon: pergament wave and dot on a wine-red rounded square, Sipline logo: wordmark with wave underline (public), Emporia Deep Red Cuvée packshot (p17), Sipline Open Graph card: "Pravi brendovi. Pouzdana distribucija." with Emporia Deep Red Cuvée bottle, ../../assets/sipline.svg?raw

### Community 24 - "How We Work Section"
Cohesion: 0.50
Nodes (3): icons, Props, s

### Community 25 - "Tech Stack & Phases"
Cohesion: 0.67
Nodes (3): Faze rada, Tehnološki stack: Astro + React islandi + TypeScript + Tailwind v4, Astro 7 + React (R3F) + GSAP + Lenis

## Ambiguous Edges - Review These
- `Rio — McCarter` → `Aloe Vera Jagoda 0,5 l PET`  [AMBIGUOUS]
  public/catalog/Sipline-katalog.pdf · relation: conceptually_related_to
- `Rio — McCarter` → `Aloe Vera Original 0,5 l PET`  [AMBIGUOUS]
  public/catalog/Sipline-katalog.pdf · relation: conceptually_related_to

## Knowledge Gaps
- **7 isolated node(s):** `astro/tsconfigs/strict`, `Tipografija: Fraunces + Manrope`, `Sipline favicon: pergament wave and dot on a wine-red rounded square`, `Emporia Žilavka small screw-cap bottle packshot (p03)`, `Emporia Žilavka large screw-cap bottle packshot (p05)` (+2 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 138 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `CLAUDE.md — MASTER PROMPT Sipline web stranica` connect `Master Prompt Design Concepts` to `Emporia Catalog Products`, `3D Bottle & Liquid Scene`, `Rio & McCarter Products`, `Strings, Base Layout & Contact`, `Form API & Deployment`, `Body&Future Products`, `Client TODOs & Media Credits`, `Mindo Coffee Products`, `Waka & Age Gate`, `Routes, Header & Privacy`, `Footer, Logo & Wave`, `Partner CTA & Brand Pages`, `Rodeo & Company Profile`, `How We Work Section`, `Tech Stack & Phases`?**
  _High betweenness centrality (0.252) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `Emporia — Carski vinogradi` (e.g. with `Emporia drvene kutije` and `Emporia kvalitetna vina`) actually correct?**
  _`Emporia — Carski vinogradi` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `astro/tsconfigs/strict`, `Tipografija: Fraunces + Manrope`, `Sipline favicon: pergament wave and dot on a wine-red rounded square` to the rest of the system?**
  _7 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Project Config & Dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.0512987012987013 - nodes in this community are weakly interconnected._
- **Why does `README.md — Sipline web stranica` connect `Form API & Deployment` to `Emporia Catalog Products`, `3D Bottle & Liquid Scene`, `Brand Data & Emporia Packshots`, `Home Page & Pour Hero`, `Strings, Base Layout & Contact`, `Client TODOs & Media Credits`, `Client Animation Runtime`, `Tech Stack & Phases`?**
  _High betweenness centrality (0.199) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Rio — McCarter` and `Aloe Vera Jagoda 0,5 l PET`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **What is the exact relationship between `Rio — McCarter` and `Aloe Vera Original 0,5 l PET`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
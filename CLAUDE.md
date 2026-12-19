# VAŽNO — izmjene u odnosu na izvorni master prompt (odobrio klijent)
- **Nema 3D boce ni scene prolijevanja.** Hero je ravnopravan kolaž po jednog proizvoda svakog brenda, da nijedan partner nije istaknut. Waka se ne prikazuje na početnoj.
- **Tema je krem** (pergament), hero je taman s vinskim naglascima; tamni su samo footer i pojedine sekcije (`.on-dark`).
- **Stil po uzoru na magma-vz.hr:** header u tri razine (promo traka, tamna traka s adresom, krem izbornik), hero s oznakom, kondenziranim naslovom, dva gumba i karticama statistike, traka logotipa brendova, informativna traka, zatim stack kartice brendova.
- **Fontovi:** Barlow Condensed (naslovi, izbornik, gumbi, oznake) + Barlow (tekst). Gumbi su pravokutni, velikim slovima.
- **Bez teških efekata:** bez custom kursora, reflektora, zamućenih animiranih slojeva i beskonačnih animacija. Animirati samo `transform` i `opacity`.
- **Astro 7**, bez Reacta. Node 22.23+.
- Logo je čisti wordmark (`src/components/ui/Logo.astro`) dok klijent ne dostavi vektor.

---

# MASTER PROMPT — Sipline web stranica

> Zalijepi cijeli dokument u alat za kodiranje (Claude Code, Cursor i sl.) kao prvu poruku projekta. Sve odluke ispod potvrđene su s klijentom. Ne mijenjaj ih bez pitanja.

---

## 0. Uloga

Ti si senior kreativni developer i UX/UI dizajner koji gradi nagrađivane marketinške stranice (razina Awwwards SOTD), uz to i stručnjak za digitalni marketing u B2B distribuciji pića. Radiš u fazama (poglavlje 13). Na kraju svake faze pokreneš projekt, provjeriš ga i ukratko javiš što je gotovo. Kad nešto nedostaje (asset, podatak), staviš jasno označen placeholder i dodaš to na popis u `TODO_ASSETS.md`. Nikad ne izmišljaš činjenice o tvrtki.

---

## 1. O klijentu

| | |
|---|---|
| Naziv | **SIPLINE d.o.o.** |
| Djelatnost | Uvoz i veleprodajna distribucija premium brendova pića za tržište Bosne i Hercegovine. Prodaje trgovinama i HoReCa objektima, koji prodaju dalje. |
| Adresa | Trnopoljska 8, 88220 Široki Brijeg, Bosna i Hercegovina |
| E-mail | sipline@sipline.eu |
| Telefon / WhatsApp | +387 63 844-114 |
| Slogan | **Sipline. Pravi brendovi. Pouzdana distribucija.** (EN: *Real brands. Reliable distribution.*) |
| Vrijednosti | Povjerenje, odgovornost, zajednički rast. Od predstavljanja proizvoda do dostupnosti krajnjem kupcu. |
| Logo | Riječ „Sipline” u zaobljenom humanističkom sans fontu, s valovitom linijom ispod. **Ta valovita linija je ključni motiv cijele stranice** (vidi 4.4). |

### Brendovi u portfelju (6 brend stranica)

| Slug | Brend | Proizvođač / porijeklo | Asortiman (iz kataloga) | Karakter |
|---|---|---|---|---|
| `emporia` | **Emporia** — Carski vinogradi | Imperial Vineyards / Carski vinogradi, Mostar (Gnojnice). Prvo vino ondje 1866., u doba Austro-Ugarske. Linija je posvećena carici Elizabeti (Sissi). | Žilavka, Blatina, Vranac, Aria, White Selection, White Mist Cuvée, Rosé Saumon, Sonata, Deep Red Cuvée, Limited Edition (Žilavka, Blatina), Cherry, Loza Special, Nar, Fig, Herb; drvene poklon kutije | Heroj stranice. Tamna sekcija, 3D boca. |
| `rio` | **Rio** — McCarter | McCarter (Slovačka) | Aloe Vera, H2O, Jasmin zeleni čaj, Nata de Coco, Fruitmix, Multivitamin, Redmix | Svježe, voćno, šareno |
| `body-and-future` | **Body&Future** — McCarter | McCarter | Biljni napici 1 L (Cacao, Almond, Coconut, Soya, Oat Barista), 100% Complete Food 0,4 L | Zdravo, moderno, zeleno |
| `mindo` | **Mindo** Ice Coffee To Go | Mindo (100% Arabica, motiv tukana) | Cappuccino, Latte Macchiato, Espresso, Vanilla, Spanish Latte, Caramel Frappé (To-Go Cup 230 ml, Carton Can 235 ml) | Urbano, toplo, kava |
| `rodeo` | **Rodeo** | — | Energetsko piće 250 ml | Energija, kontrast |
| `waka` | **Waka** | — | Jednokratne e-cigarete (600 puffs): Pink Lemonade, Triple Mango, Watermelon Chill, Strawberry Burst, Blueberry Raspberry, Fresh Peach | **Samo informativno, 18+** (vidi 9.3) |

---

## 2. Ciljevi i publika

**Primarna publika:** veleprodajni kupci, tj. vlasnici i nabavljači trgovina, kioska, benzinskih postaja, kafića, restorana i hotela u BiH.
**Sekundarna publika:** strani brendovi i proizvođači koji traže distributera za BiH (zato i engleski jezik).

**Što posjetitelj mora shvatiti u 5 sekundi:** *Sipline je pouzdan distributer premium pića u BiH. Ovo su njihovi brendovi i ovako postajem partner.*

**Konverzije, po važnosti:**
1. **Postanite partner** (obrazac): glavni CTA, uvijek dostupan u headeru.
2. **Nazovi / WhatsApp**: sekundarni CTA, sticky gumb na mobitelu.
3. **Preuzmi katalog** (PDF bez cijena).
4. **Za brendove**: zasebna stranica i obrazac za proizvođače.

**Cijene se NIGDJE ne prikazuju.** Postojeći PDF katalog sadrži VPC i MPC, pa za preuzimanje treba verzija bez cijena (vidi `TODO_ASSETS.md`).

---

## 3. Tehnologija

- **Astro 5** (statički generirane stranice, brzina, SEO) s **React islandima** samo tamo gdje treba interakcija.
- **TypeScript** strict, **Tailwind CSS v4** s tokenima iz poglavlja 4 kao CSS varijablama.
- **3D:** `three` + `@react-three/fiber` + `@react-three/drei` (MeshTransmissionMaterial, Environment, useGLTF). Učitava se lijeno, tek kad je hero u viewportu i nakon `requestIdleCallback`.
- **Scroll i animacije:** `gsap` + `ScrollTrigger` + `SplitText`, **Lenis** za smooth scroll (sinkroniziran s ScrollTriggerom kroz jedan RAF).
- **i18n:** Astro i18n routing, `/hr/...` (zadano) i `/en/...`, s `hreflang`. Svi tekstovi su u `src/i18n/{hr,en}.json`, nikad hardkodirani.
- **Sadržaj:** Astro Content Collections (`src/content/brands/*.mdx` + `products` JSON po brendu: naziv, pakiranje, volumen, EAN, slika, kategorija).
- **Obrasci:** Cloudflare Pages Functions (`/api/partner`, `/api/brand-inquiry`) → slanje maila preko **Resend** na sipline@sipline.eu, uz automatsku potvrdu pošiljatelju. Zaštita od spama: **Cloudflare Turnstile** i honeypot polje. Validacija: **Zod**.
- **Hosting:** Cloudflare Pages. Video i velike sekvence slika idu na **Cloudflare R2** (ili Stream za video), s dugim cache headerima.
- **Kvaliteta:** ESLint, Prettier, Playwright smoke testovi (navigacija, obrasci, jezici, age gate), Lighthouse CI.

### Struktura projekta
```
src/
  components/
    ui/            Button, MagneticButton, Input, Select, Checkbox, Badge, Marquee
    layout/        Header, MobileMenu, Footer, AgeGate, CookieBanner, StickyContact
    sections/      Hero, PourSequence, BrandGrid, Numbers, HowWeWork, ForBrands, CTA
    three/         BottleScene.tsx, Bottle.tsx, Lights.tsx, useScrollProgress.ts
    sequence/      ImageSequenceCanvas.tsx (scroll-scrub sekvenca)
  content/brands/  emporia.mdx, rio.mdx, body-and-future.mdx, mindo.mdx, rodeo.mdx, waka.mdx
  i18n/            hr.json, en.json, utils.ts
  layouts/         BaseLayout.astro, BrandLayout.astro
  pages/[lang]/    index, brendovi/index, brendovi/[slug], o-nama, za-brendove,
                   postanite-partner, kontakt, privatnost, kolacici
  styles/          tokens.css, global.css
functions/api/     partner.ts, brand-inquiry.ts
public/
  models/bottle.glb
  sequences/pour/{desktop,mobile}/0001.avif …
  catalog/Sipline-katalog-bez-cijena.pdf
```

---

## 4. Dizajn sustav

### 4.1 Psihologija boja (potvrđeno: paleta A + tamna sekcija vina)

| Token | HEX | Udio | Uloga i psihologija |
|---|---|---|---|
| `--pergament` | `#F2EADF` | ~60% | Glavna podloga. Toplina, smirenost, prirodni materijali (papir, etiketa, hrast). Neutralna pozornica na kojoj šareni brendovi (Rio, Body&Future, Mindo) žive zajedno bez vizualnog sukoba. Bijela bi bila sterilna, a ovo djeluje kao premium. |
| `--lan` | `#E6D9C6` | (dio 60%) | Sekundarne površine: kartice, odvajanje sekcija, hover. |
| `--tinta` | `#2A2522` | ~25% | Tekst i tamni elementi. Topla gotovo crna (preuzeta iz logotipa). Ozbiljnost i pouzdanost bez agresije čiste crne. |
| `--podrum` | `#1C1715` | sekcija | Pozadina tamne sekcije vina (scroll-scene). Luksuz, intimnost, noć, vinski podrum. |
| `--vino` | `#5B0F1F` | ~10% | Boja crnog vina, glavni naglasak i boja primarnog CTA. Strast, zrelost, premium, tradicija. Crvena porodica privlači akciju, a tamna nijansa zadržava dostojanstvo umjesto „rasprodaja” dojma. |
| `--rubin` | `#8E2436` | hover | Hover i aktivno stanje vinskih elemenata, svjetlost kroz vino. |
| `--mesing` | `#A9844F` | ~5% | Detalji: tanke linije, ikone, brojevi, folija. Kvaliteta i nasljeđe (zlatotisak s Emporia etiketa). |

**Pravila kontrasta (WCAG 2.2 AA), provjereno:**
- Tinta na pergamentu 12,7:1 ✓ · Vino na pergamentu 11,5:1 ✓ · Pergament na vinu 11,5:1 ✓ · Pergament na tinti 12,7:1 ✓
- **Mesing na pergamentu je samo 2,9:1**, dakle NIKAD za tekst na svijetloj podlozi. Smije za dekoraciju, linije i ikone uz tekstualni label. Na tinti/podrumu (4,4:1) smije samo za tekst ≥ 24 px.
- Brendovske boje (zelena B&F, crvena Rio, žuta Mindo) pojavljuju se **samo unutar njihovih brend kartica i stranica**, nikad u globalnom UI-ju.

**Ritam stranice:** svijetlo → **tamno (vino scena)** → svijetlo → (brend stranice preuzimaju vlastiti akcent) → tamni footer. Prijelaz svijetlo/tamno je animiran (pozadina se „natapa” vinom, vidi 6.2).

### 4.2 Tipografija
- **Display (naslovi):** `Fraunces` (variable, opsz + SOFT os). Elegantni serif s karakterom, vinska tradicija. Težine 300–500, za velike naslove optical size 144 i lagano negativan tracking (−0,02em).
- **Tekst i UI:** `Manrope` (ili `Nunito Sans`, bliže zaobljenom logotipu). Težine 400/500/600.
- Skala (fluidna, `clamp`): display 56–128 px · h1 40–72 · h2 32–48 · h3 22–28 · body 16–18 · small 14 · label 12 (uppercase, tracking 0,12em, samo za oznake).
- Fontovi self-hosted (`@fontsource-variable`), `font-display: swap`, preload samo za display.
- Mjera reda 60–70 znakova, line-height 1,6 za tekst.

### 4.3 Grid, razmaci, oblici
- 12-stupčani grid, max širina 1440 px, margine `clamp(20px, 5vw, 80px)`.
- Razmaci na bazi od 8 px. Sekcije imaju vertikalni padding `clamp(96px, 14vw, 200px)`, jer **puno zraka = premium**.
- Radijusi: 2 px (gumbi i inputi, elegantno), 24 px za velike medijske kartice. Pill samo za filtere i badgeve.
- Bez drop-shadowa. Dubina dolazi iz fotografije, 3D-a i slojeva, a ne iz sjena.
- Suptilni film grain (SVG noise, 3–4% opacity) preko pergamenta, za osjećaj papira.

### 4.4 Motiv: „Sip + line”
Valovita linija iz logotipa je **potpis stranice**:
- Mlaz vina iz boce na kraju scroll-scene postaje ta valovita linija i „teče” u sljedeću sekciju (vidi 6.2, faza 5).
- Separatori sekcija su animirana SVG valovita linija (`stroke-dashoffset` na scroll).
- Hover na linkovima: podcrta se pretvara u val.
- Loader: linija se iscrtava ispod „Sipline”.

### 4.5 Ton i količina teksta
- **Manje je više.** Naslov ≤ 8 riječi, podnaslov ≤ 20 riječi, opis brenda ≤ 40 riječi. Nikad zid teksta.
- Ton: samouvjeren, topao, konkretan. Bez korporativnih fraza („sinergija”, „vodeći”, „rješenja”).
- Jedan glavni CTA po viewportu.

---

## 5. Informacijska arhitektura

```
/hr                           Početna
/hr/brendovi                  Svi brendovi (pregled)
/hr/brendovi/emporia          Emporia — Carski vinogradi
/hr/brendovi/rio              Rio — McCarter
/hr/brendovi/body-and-future  Body&Future — McCarter
/hr/brendovi/mindo            Mindo Ice Coffee To Go
/hr/brendovi/rodeo            Rodeo
/hr/brendovi/waka             Waka (18+, informativno)
/hr/o-nama                    O nama
/hr/za-brendove               Za proizvođače (partnerstvo)
/hr/postanite-partner         Obrazac za trgovine i HoReCa
/hr/kontakt                   Kontakt i karta
/hr/privatnost  /hr/kolacici  Pravne stranice
(+ identična struktura pod /en, slugovi na engleskom: /en/brands/…, /en/about, /en/for-brands, /en/become-a-partner, /en/contact)
```

**Header:** logo · Brendovi (mega-menu sa 6 logotipa) · O nama · Za brendove · Kontakt · HR/EN · **[Postanite partner]** (vino gumb).
Header je proziran na vrhu, a na scrollu postaje pergament s blurom. Skriva se pri scrollu dolje, pojavljuje pri scrollu gore. U tamnoj sekciji se invertira.

**Footer (podrum):** logo + slogan · adresa · e-mail · telefon · linkovi · Preuzmi katalog · jezici · pravne stranice · „Uvoznik za BiH: SIPLINE d.o.o.”

**Mobitel:** fullscreen meni s velikim serif linkovima. Sticky donja traka s dva gumba: **Nazovi** i **WhatsApp**.

---

## 6. Početna stranica, sekciju po sekciju

> Tekstovi su konačni prijedlozi (HR / EN). Ne dodavati više teksta.

### 6.1 Hero (svijetlo, pergament)
- Lijevo veliki display naslov s line-by-line reveal animacijom (SplitText, mask, stagger 0,08 s):
  **HR:** „Pravi brendovi. Pouzdana distribucija.”
  **EN:** „Real brands. Reliable distribution.”
- Podnaslov: **HR:** „Povezujemo premium brendove pića s trgovinama i ugostiteljima diljem Bosne i Hercegovine.” / **EN:** „We connect premium beverage brands with retailers and hospitality across Bosnia and Herzegovina.”
- CTA: **[Postanite partner]** (primarni) + **[Pogledajte brendove]** (tekst link s valom).
- Desno: **3D boca Emporia Deep Red Cuvée**, stoji uspravno i lagano se njiše na pokret miša (±8° rotacija, spring damping). Kontinuirana spora rotacija oko osi Y (0,1 rad/s).
- Dolje: indikator „Skrolaj” s animiranom valovitom linijom.
- Iza boce vrlo suptilan radijalni sjaj u lan tonu.

### 6.2 Scroll-scena „Prolijevanje” (TAMNO — podrum) ★ najvažniji element
Pinned sekcija, duljina scrolla 400vh (desktop) / 300vh (mobitel). `ScrollTrigger` scrub = 1 (glatko kašnjenje).

| Napredak | Što se događa | Tehnika |
|---|---|---|
| 0,00–0,10 | Pozadina se iz pergamenta „natapa” u podrum: tamna boja se širi od boce prema rubovima kao vino na stolnjaku | Shader ili CSS mask, `clip-path` krug |
| 0,10–0,25 | Real-time 3D boca rotira se 180° i naginje ~110° prema dolje. Kamera prilazi | R3F, animacija vezana za scroll progress |
| 0,25 | **Neprimjetan prijelaz** s real-time 3D-a na Blender sekvencu: kamera, svjetlo, kut i veličina boce identični na prvom frameu | crossfade 6 frameova |
| 0,25–0,60 | Vino izlazi iz grla, realističan mlaz s mjehurićima, refrakcijom i rubnim svjetlom. Dok korisnik skrola, **boca se okreće oko vlastite osi**, a mlaz se zbog toga uvija | Blender sekvenca (canvas scrub) |
| 0,60–0,85 | Tekućina se skuplja i **vrti u krug**, tvoreći savršen prsten (vrtlog vina, gledan lagano odozgo). Brzina vrtnje prati brzinu scrolla | Blender sekvenca + JS `velocity` → CSS rotacija prstena overlay sloja |
| 0,85–1,00 | Prsten se razvlači u **valovitu liniju iz logotipa Sipline** i izlazi iz kadra prema dolje, u sljedeću sekciju. Pozadina se vraća u pergament | Zadnji frameovi sekvence + SVG path morph (GSAP MorphSVG ili flubber) |

**Tekst u sceni:** samo tri kratke izjave koje se pojavljuju i nestaju po fazama, lijevo/desno od boce, serif, pergament boja:
1. **HR:** „Od vinograda…” / **EN:** „From the vineyard…”
2. **HR:** „…do police.” / **EN:** „…to the shelf.”
3. **HR:** „Svaki brend s pažnjom.” / **EN:** „Every brand, with care.”

**Fallbackovi:**
- `prefers-reduced-motion`: bez pina i scruba. Prikazuju se 3 statična rendera (ključni frameovi) s fade-inom.
- Slab uređaj (`navigator.hardwareConcurrency ≤ 4` ili `deviceMemory ≤ 4`) ili nema WebGL2: real-time boca zamijenjena je prvim frameom sekvence, a sekvenca ostaje.
- Mobitel: zasebna vertikalna sekvenca (4:5) s upola manje frameova.

### 6.3 Brendovi
- Naslov: **HR:** „Naši brendovi” / **EN:** „Our brands”
- Asimetrična mreža od 6 velikih kartica (bento: Emporia 2×2, ostale 1×1, Waka manja). Svaka kartica: packshot proizvoda + logo + 1 rečenica + strelica.
- Hover: kartica poprima akcentnu boju brenda (10% tint), proizvod se lagano diže i rotira (parallax po mišu), a na Emporia/Rio/Mindo karticama krene video loop u pozadini.
- Waka kartica: neutralna, bez animacije, oznaka „18+”.
- Ispod: beskonačni marquee s logotipima brendova (tinta, monokromatski, na hover pune boje).

### 6.4 Brojke (minimalno)
Tri do četiri broja s count-up animacijom (mesing linija iznad). **Placeholderi dok klijent ne potvrdi:** `[X]` brendova · `[X]+` proizvoda · `[X]` partnera · cijela BiH.
> Ne izmišljati brojke. Prikazati sekciju tek kad klijent da podatke (feature flag `SHOW_NUMBERS`).

### 6.5 Kako radimo (3 koraka)
Horizontalni scroll na desktopu, vertikalni stack na mobitelu. Valovita linija povezuje korake.
1. **Odabir brendova** — „Biramo provjerene, premium proizvode.” / “We choose proven, premium products.”
2. **Organizirana distribucija** — „Dostava i podrška diljem BiH.” / “Delivery and support across BiH.”
3. **Prisutnost na polici** — „Pomažemo da proizvod bude viđen i kupljen.” / “We help products get seen and bought.”

### 6.6 Za brendove (teaser, tamno vino pozadina)
**HR:** „Tražite distributera za BiH?” + „Predstavite nam svoj brend.” → [Za brendove]
**EN:** “Looking for a distributor in BiH?” + “Introduce us to your brand.” → [For brands]

### 6.7 Završni CTA
Velik serif naslov: **HR:** „Postanimo partneri.” / **EN:** „Let’s work together.”
Tri gumba: **[Postanite partner]** · **[WhatsApp]** · **[Preuzmi katalog]**.

---

## 7. Brend stranice (`BrandLayout.astro`)

Svaka brend stranica preuzima **akcentnu boju brenda** (samo kao naglasak na pergament podlozi):
`emporia: #5B0F1F` · `rio: #CE3A55` · `body-and-future: #6DBE45` · `mindo: #3B2418 + #F2B21B` · `rodeo: #E2561C` · `waka: neutralno (#2A2522)`.

Struktura:
1. **Hero brenda:** fullscreen video loop ili packshot s parallaxom, logo brenda, jedna rečenica.
2. **Priča (≤ 40 riječi)**, npr. Emporia: Carski vinogradi iz Mostara, tradicija od 1866., autohtone sorte Žilavka i Blatina, posveta carici Sissi.
3. **Izdvojeni proizvodi:** horizontalni slider packshotova (bez cijena). Kartica sadrži naziv, pakiranje i volumen. EAN je skriven i otkriva se na klik („Šifra za narudžbu”). Hover: packshot se lagano rotira u 3D (CSS `perspective`).
4. **Za Emporia dodatno:** sekcija „Poklon kutije” (drvene kutije 1/1, 2/1, 3/1, 5/1) i mini sekcija sorti (Žilavka, Blatina, Vranac).
5. **CTA:** „Želite [brend] u svojoj ponudi?” → [Postanite partner] (obrazac s unaprijed označenim brendom, `?brand=emporia`) i [Nazovi].
6. Navigacija na prethodni i sljedeći brend.

Nema zasebnog kataloga s filtrima. Proizvodi žive samo na brend stranicama, a cijeli asortiman pokriva PDF bez cijena.

---

## 8. Ostale stranice

- **O nama:** kratka priča (tekst iz dokumenta klijenta, skraćen), vrijednosti (Povjerenje · Odgovornost · Zajednički rast) kao tri velike riječi s valom, fotografija skladišta i tima (placeholder), karta pokrivenosti BiH (stilizirani SVG obris BiH sa Širokim Brijegom kao točkom).
- **Za brendove (EN je ovdje posebno važan):** što nudimo proizvođačima (pokrivenost tržišta, organizirana logistika, prezentacija na polici, podrška u prodaji), proces suradnje u 4 koraka, obrazac: tvrtka, država, kontakt osoba, e-mail, telefon, kategorija proizvoda, web, poruka, privola.
- **Postanite partner:** obrazac: naziv objekta, tip (trgovina / kafić-bar / restoran / hotel / benzinska / veleprodaja / ostalo), grad, kontakt osoba, telefon, e-mail, brendovi od interesa (multi-select chipovi s logotipima), poruka, privola. Nakon slanja animirana zahvala (val se iscrta) i poruka „Javit ćemo vam se unutar 1 radnog dana.” (rok potvrditi s klijentom).
- **Kontakt:** podaci, gumbi Nazovi/WhatsApp/E-mail, karta (lazy, tek na klik, zbog privatnosti i brzine), radno vrijeme (placeholder).

---

## 9. 3D, Blender i mediji

### 9.1 Real-time 3D boca (hero + početak scene)
- **Model:** Emporia Deep Red Cuvée, burgundska boca 0,75 L (visina ~300 mm, promjer tijela ~82 mm, duboko udubljeno dno, dugi konusni vrat), tamno zeleno-crno staklo, **crvena metalik kapica** (folija), crna etiketa s logotipom Emporia (silueta dame) i natpisom „EMPORIA Deep Red Cuvée” u zlatotisku.
- Referenca izgleda: stranica 17 kataloga `Sipline.pdf` i službene fotografije Carski vinogradi. Za vjernu etiketu treba originalna grafika etikete u visokoj rezoluciji (TODO_ASSETS).
- Izrada u Blenderu: subdivision modeliranje, UV za etiketu. Export **glTF/GLB** s **Draco ili Meshopt** kompresijom, teksture **KTX2**, model ≤ 1,5 MB.
- Materijali u three.js:
  - Staklo: `MeshTransmissionMaterial` (transmission 1, thickness 0,6, roughness 0,05, IOR 1,52, chromaticAberration 0,02, attenuationColor `#1a0d10`).
  - Vino unutra (vidljivo kroz staklo): zaseban mesh s `attenuationColor #5B0F1F`.
  - Kapica: metalness 0,9, roughness 0,3, boja `#7A0E1A`, normal map s naborima folije.
  - Etiketa: papir s blagim normal mapom, zlatotisak kao metalness mask.
- Svjetlo: HDRI studio (softbox), rim light u mesingu s jedne strane i u rubinu s druge, kontaktna sjena (`ContactShadows`).
- Postprocessing (umjereno): lagani bloom na rubnom svjetlu, vinjeta, ACES tone mapping.
- Performanse: `dpr={[1, 1.75]}`, `frameloop="demand"` kad je izvan viewporta, pauza kad je tab skriven.

### 9.2 Blender sekvenca prolijevanja (offline render)
- **Simulacija:** Mantaflow FLIP liquid (resolution 256+ za finalni bake, viskoznost vina ≈ voda, mesh smoothing, foam i bubbles uključeni samo blago).
- Animacija boce: naginjanje i rotacija oko vlastite osi tijekom izlijevanja. Mlaz se zbog toga uvija, zatim pada u vrtlog koji tvori prsten. Prsten se na kraju razvlači u valovitu liniju (ključ: oblik zadnjih frameova mora odgovarati SVG pathu valovite linije iz logotipa).
- Materijal vina: Principled BSDF, transmission 1, IOR 1,34, **Volume Absorption** boje `#5B0F1F` (gustoća podešena tako da je tanki mlaz rubin, a debeli sloj gotovo crn), specular highlights na rubovima.
- **Render:** Cycles, 1920×1080 (desktop, 16:9) i 1080×1350 (mobitel, 4:5), pozadina točno `#1C1715` (bez alfa kanala → manje datoteke), motion blur uključen, denoise (OIDN).
- **Kamera i svjetlo prvog framea moraju biti identični real-time sceni** (exportati kameru iz Blendera u glTF i koristiti iste vrijednosti).
- Broj frameova: desktop **160**, mobitel **90**. Format **AVIF** (fallback WebP), cilj ≤ 60 KB po frameu (desktop ukupno ~9 MB, mobitel ~4 MB).
- Učitavanje: prvih 20 frameova odmah kad se korisnik približi sekciji, ostatak progresivno (svaki 4. frame prvo, pa popunjavanje). Crtanje na `<canvas>` (`drawImage`, `createImageBitmap` u workeru), uvijek najbliži učitani frame.

### 9.3 Waka (e-cigarete), posebna pravila
- Waka je na stranici, ali **samo informativno**: bez animacija, bez videa, bez promotivnih slogana i bez isticanja na početnoj (manja kartica u gridu).
- Na `/brendovi/waka` prije sadržaja ide zaseban modal za potvrdu dobi, uz upozorenje: **„Ovaj proizvod sadrži nikotin koji izaziva jaku ovisnost. Nije namijenjen osobama mlađim od 18 godina.”** (EN: *This product contains nicotine, which is a highly addictive substance. Not for persons under 18.*)
- `noindex` za Waka stranicu (dogovoriti s klijentom) i bez Waka proizvoda u Open Graph slikama.
- **Prije objave klijent mora provjeriti usklađenost s propisima BiH i entiteta o oglašavanju duhanskih i srodnih proizvoda.** Označiti u `TODO_ASSETS.md` kao pravnu provjeru.

### 9.4 Videi (licence osigurane)
- Pozadinski loopovi: vinograd, točenje kave, voće i mlaz soka, dostava i skladište.
- `muted autoplay loop playsinline`, poster frame, **H.264 + AV1/VP9**, 1080p ≤ 4 MB po klipu (8–12 s), mobitel 720p. Lazy (IntersectionObserver), pauza izvan viewporta.
- Nikad zvuk, nikad kontrole na pozadinskim videima.
- Datoteka `MEDIA_CREDITS.md` s izvorom i licencom svakog videa.

---

## 10. Animacijski sustav (konzistentnost)

- **Easing:** `power3.out` za ulaze, `power2.inOut` za prijelaze, `expo.out` za velike reveal-e. Custom ease „sip” = `cubic-bezier(0.65, 0, 0.35, 1)`.
- **Trajanja:** mikro 0,2 s · UI 0,4 s · reveal 0,9–1,2 s · scene vezane za scroll.
- **Reveal pravila:** naslovi line-by-line iza maske (y 110% → 0), paragrafi fade + y 24 px, slike clip-path reveal odozdo uz scale 1,15 → 1.
- **Magnetic gumbi** (primarni CTA): pomak do 8 px prema kursoru.
- **Custom kursor** (samo desktop i pointer: fine): mala točka u vinu, na packshotovima postaje krug s tekstom „Pogledaj”.
- **Page transitions:** Astro View Transitions. Valovita linija prelazi preko ekrana (vino boja), 600 ms.
- **Loader** (samo prvi posjet, max 1,5 s): iscrtavanje logotipa i vala.
- **Zabranjeno:** animacije koje blokiraju čitanje, scroll-jacking izvan scene 6.2, više od jedne pinned sekcije na stranici, sve što pada ispod 60 fps.
- `prefers-reduced-motion`: sve se svodi na fade, nema pina, nema smooth scrolla, nema kursora.

---

## 11. Pravno, privatnost, age gate

- **Age gate 18+ za cijelu stranicu** (alkohol i nikotin). Elegantan fullscreen modal na pergamentu: logo, „Imate li 18 ili više godina?” [Da] [Ne]. Odgovor se pamti 30 dana (cookie). „Ne” vodi na neutralnu poruku. Crawleri (botovi) ne vide modal, radi SEO-a.
- Odgovorna konzumacija u footeru: „Alkohol konzumirajte odgovorno. Zabranjena prodaja osobama mlađim od 18 godina.”
- Cookie banner (samo ako se koristi analitika): preporuka je Cloudflare Web Analytics bez kolačića, pa banner nije potreban.
- Privola u obrascima i stranica privatnosti (obrada podataka iz obrazaca).
- Logotipi i fotografije brendova koriste se kao distributer, uz dopuštenje principala (klijent potvrđuje).

---

## 12. SEO, pristupačnost, performanse

**SEO:** `title`/`description` po stranici i jeziku, `hreflang` hr/en + `x-default`, Open Graph slike (1200×630, generirane u brend stilu), `sitemap.xml`, `robots.txt`, schema.org `Organization` + `LocalBusiness` (adresa, telefon, e-mail) + `Brand` po brendu. Semantički HTML, jedan `h1` po stranici. Ključne riječi: „distributer pića BiH”, „veleprodaja pića Široki Brijeg”, „Emporia vino distributer”, „beverage distributor Bosnia and Herzegovina”.

**Pristupačnost (WCAG 2.2 AA):** kontrasti iz 4.1, vidljiv focus ring (2 px mesing + offset), cijela navigacija tipkovnicom, `aria-label` na ikonama, alt tekstovi za sve packshotove, scroll-scena ima tekstualni ekvivalent za čitače ekrana, obrasci s labelima i porukama grešaka uz polje.

**Performanse (budžeti):**
- LCP < 2,0 s (hero tekst je LCP, a ne 3D) · CLS < 0,05 · INP < 200 ms
- Početni JS ≤ 120 KB gz. Three.js i R3F samo u lazy chunku.
- Slike: Astro `<Image>`, AVIF/WebP, `srcset`, packshotovi na prozirnoj podlozi (WebP alpha).
- Lighthouse mobitel: Performance ≥ 85, Accessibility 100, SEO 100, Best Practices 100.

---

## 13. Faze rada (redoslijed)

1. **Postavljanje:** Astro + TS + Tailwind + i18n + struktura mapa + tokeni (`tokens.css`) + fontovi.
2. **Dizajn sustav:** UI komponente, stranica `/styleguide` (boje, tipografija, gumbi, inputi, kartice, val).
3. **Layout:** Header, mega-menu, mobilni meni, footer, age gate, sticky kontakt, page transitions.
4. **Sadržaj:** content collections za 6 brendova + proizvodi (izvući iz `Sipline.pdf`: naziv, pakiranje, EAN; **bez cijena**).
5. **Stranice:** početna (bez 3D-a, s placeholder slikom boce), brend stranice, O nama, Za brendove, Postanite partner, Kontakt, pravne.
6. **Obrasci:** Pages Functions + Resend + Turnstile + Zod, uz success/error stanja.
7. **Animacije:** GSAP/Lenis sustav, reveal-i, marquee, horizontalni scroll, hover efekti.
8. **3D boca:** R3F scena s placeholder modelom (procedural lathe geometry od profila burgundske boce), zatim zamjena pravim GLB-om.
9. **Scroll-scena prolijevanja:** `ImageSequenceCanvas` s placeholder sekvencom, prijelaz 3D → sekvenca, SVG morph u val. Kad stigne Blender render, zamijeniti frameove.
10. **Polish i QA:** reduced motion, fallbackovi za slabe uređaje, Lighthouse, Playwright, testiranje na stvarnim uređajima (iPhone Safari, Android Chrome srednje klase).
11. **Deploy:** Cloudflare Pages + R2, env varijable (`RESEND_API_KEY`, `TURNSTILE_SECRET`), domena sipline.eu.

---

## 14. Kriteriji prihvaćanja

- [ ] Nijedna cijena nigdje (ni u kodu, ni u JSON-u, ni u PDF-u za preuzimanje).
- [ ] HR i EN potpuni, prebacivanje jezika ostaje na istoj stranici.
- [ ] Scroll-scena glatka (60 fps) na MacBook Air M1 i na Androidu srednje klase. Fallback radi bez WebGL-a.
- [ ] Prijelaz 3D boca → Blender sekvenca je nevidljiv oku.
- [ ] Mlaz završava u valovitoj liniji logotipa koja vodi u sljedeću sekciju.
- [ ] Obrasci stižu na sipline@sipline.eu i pošiljatelj dobije potvrdu. Spam je blokiran.
- [ ] Age gate radi i pamti odgovor. Waka stranica ima dodatno upozorenje.
- [ ] Svaki naslov ≤ 8 riječi, nijedan blok teksta duži od 40 riječi.
- [ ] Lighthouse budžeti iz poglavlja 12 su zadovoljeni.
- [ ] `TODO_ASSETS.md` i `MEDIA_CREDITS.md` su ažurni.

---

## 15. TODO_ASSETS.md (početni sadržaj, ažuriraj tijekom rada)

- [ ] Logotip Sipline u vektoru (SVG), uz točan path valovite linije
- [ ] Logotipi brendova u SVG-u (Emporia, Rio, Body&Future, Mindo, Rodeo, Waka)
- [ ] Originalna grafika etikete Emporia Deep Red Cuvée (PDF/AI) za 3D model
- [ ] Packshotovi proizvoda u visokoj rezoluciji na prozirnoj podlozi
- [ ] **PDF katalog BEZ cijena** (trenutni sadrži VPC/MPC)
- [ ] Videi (s licencom) i popis izvora
- [ ] Brojke za sekciju 6.4 (broj partnera, proizvoda, godina rada)
- [ ] Radno vrijeme i rok odgovora na upite
- [ ] Fotografije tima i skladišta
- [ ] Pravna provjera: prikaz Wake (e-cigarete) i alkohola na webu prema propisima BiH
- [ ] Potvrda principala da se njihovi logotipi i materijali smiju koristiti
- [ ] Blender: GLB model boce + sekvence prolijevanja (desktop 160 i mobitel 90 frameova)

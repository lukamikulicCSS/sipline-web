# Sipline — web stranica

Astro 7 + GSAP + Lenis (bez Reacta i 3D-a), hosting na Cloudflare Pages.
Krem tema s vinskim naglascima, fontovi Barlow Condensed i Barlow, raspored po uzoru na magma-vz.hr.
**Potreban Node.js 22.23 ili noviji** (`node -v`).
HR (`/hr/`) i EN (`/en/`), bez cijena, s age gateom 18+.

## Pokretanje lokalno (Windows CMD)

```cmd
cd C:\putanja\do\sipline
npm install
npm run dev
```
Otvori http://localhost:4321/hr/

Produkcijski build i pregled:
```cmd
npm run build
npm run preview
```

## Obrasci lokalno (Cloudflare Functions)

```cmd
copy .env.example .env
npm run build
npx wrangler pages dev dist --binding RESEND_API_KEY=re_xxx --binding MAIL_TO=tvoj@mail.com
```

## Deploy na Cloudflare Pages

```cmd
npx wrangler login
npm run deploy
```
Zatim u Cloudflare Pages > sipline > Settings > Environment variables dodaj:
`RESEND_API_KEY`, `TURNSTILE_SECRET`, `MAIL_TO`, `MAIL_FROM`, `PUBLIC_TURNSTILE_SITE_KEY`.
Domenu `sipline.eu` poveži pod Custom domains. U Resendu verificiraj domenu s koje šalješ (npr. `sipline.eu`) i postavi `MAIL_FROM=Sipline web <web@sipline.eu>`.

## Gdje je što

| Što | Datoteka |
|---|---|
| Boje, fontovi, razmaci | `src/styles/global.css` |
| Svi tekstovi HR/EN | `src/i18n/strings.ts` |
| Brendovi i proizvodi | `src/data/brands.ts` |
| Header (3 razine) | `src/components/layout/Header.astro` |
| Hero, traka brendova, info traka | `src/components/sections/HomeHero.astro`, `BrandBand.astro`, `InfoStrip.astro` |
| Kartice brendova | `src/components/sections/BrandStack.astro` |
| Animacije (reveal, kursor, prijelazi) | `src/lib/main.ts` |
| Obrasci (server) | `functions/api/*.ts` |
| Katalog bez cijena | `public/catalog/Sipline-katalog.pdf` |

Video u heroju: stavi video u `public/videos/` i u `.env` postavi `PUBLIC_HERO_VIDEO=/videos/ime.mp4`.

Brojke na početnoj (sekcija „Brojke”) uključuju se u `src/views/Home.astro` (`SHOW_NUMBERS`) kad klijent da podatke.

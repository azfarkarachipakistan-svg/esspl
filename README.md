# ESSPL Premium — React + Vite + Tailwind + GSAP

Cinematic rebuild of **esspl.com.pk** for Electronic Safety & Security (PVT) Ltd.
Industry-standard stack — no plain-HTML template look.

## Stack

- **React 19 + Vite** — component architecture, instant HMR
- **Tailwind CSS v4** — utility-first styling, custom theme in `src/index.css`
- **GSAP 3 + ScrollTrigger** — scroll-scrubbed animations, pinned galleries, parallax
- **Lenis** — buttery smooth scrolling, synced with GSAP's ticker
- **React Router** (hash router — works from `file://`, Live Server, and any static host)

## Run it

```bash
cd esspl-premium
npm install
npm run dev      # → http://localhost:5173
npm run build    # → dist/ (static, deploy anywhere)
```

Open the folder in **Antigravity** via File → Open Folder.

## What's inside

| Route | Content |
|---|---|
| `/` | Video hero (AI-generated aerial film) + live telemetry, ticker, sticky service deck, tabbed platform dashboards over SOC footage, **pinned horizontal scroll-scrub gallery**, stats, product rail, ROI calculator, PSL stadium case film, testimonials, night-city CTA film |
| `/solutions` | Video hero + 5 anchored disciplines (physical, fleet, fuel, NFPA fire matrix, rental) |
| `/products` | Filterable catalog (11 products), live search, **RFQ basket** → quote email |
| `/about` | Heritage timeline with scroll-drawn progress line, mission/vision, credentials |
| `/portal` | ESS Track + support-ticket login previews |
| `/contact` | Department cards, HQ map, **3-step audit form** with validation + success state |

## Media

- `public/videos/` — 6 AI-generated cinematic background films (hero, SOC, fleet, stadium, engineer, city night)
- `public/img/` — 10 photographic assets (posters + gallery frames)

## Key components (`src/components/`)

`Navbar` (mega menu + mobile drawer) · `VideoBg` (scrub-scalable bg video) ·
`HorizontalScrub` (pinned scroll-driven gallery) · `ParallaxImage` ·
`Reveal` / `RevealLines` (scroll entrances) · `CountUp` · `Marquee` ·
`PageHero` · `SectionHead` · `Footer` · `MobileBar`

Corporate data (address, phones, emails, PTA/SECP) lives in `src/data/site.js` —
update once, reflected everywhere.

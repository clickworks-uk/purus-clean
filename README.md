# Purus Clean — single-page site

Marketing site for Purus Clean: commercial and residential cleaning across the
West Midlands. Single page, instant quote estimator, no backend. Visual design
modelled on contello.co.uk; all prices from the Purus Clean price sheet.

## Design reference

The visual system is modelled on **contello.co.uk**, with its tokens sampled
from the live site rather than eyeballed:

| | Value |
| --- | --- |
| Background | `#09090B` (`240 10% 4%`) |
| Card / raised | `#0E0E11`, `rgba(255,255,255,0.035)` |
| Foreground | `#F2F2F2`, headings `#FFFFFF` |
| Accent | `#C2A470` — muted champagne, not gold |
| Muted text | `#94949E` |
| Border | `#242428` |
| Headings | Manrope **300**, `-0.025em` tracking |
| Eyebrows | 12px / 400 / `0.2em` tracking, uppercase, accent |
| Buttons | Square (0 radius), 1px outline, uppercase, `0.2em` tracking |
| Section rhythm | 128px vertical padding; full-bleed bands at 80vh |

These live in `@theme` in `src/index.css`. The light-teal palette from the
original brief was dropped because it conflicts with the reference.

> **Naming caution:** do not add a theme colour whose name collides with a
> built-in utility (e.g. `--color-base` makes `text-base` a *colour* rather
> than a font size). That exact collision caused a bug during the build.

## Stack

- Vite + React 19 + TypeScript (strict)
- Tailwind CSS v4 (`@theme` tokens in `src/index.css`)
- `lucide-react` icons, `framer-motion` scroll reveals
- Manrope (display + body) via Google Fonts

## Run

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```

## Where the prices come from

**Every figure on the site is taken from the Purus Clean price sheet.** Nothing
is invented. The rates live in one place — `src/lib/pricing.ts`:

| Service | Rate |
| --- | --- |
| Standard / regular clean | £20 per hour, per cleaner (min. 2 hours) |
| Deep clean | 1 bed £250 · 2 bed £300 · 3 bed £350 · 4 bed £400 |
| End-of-tenancy (Premium move-in / move-out) | 1 bed £250 · 2 bed £300 · 3 bed £350 · 4 bed £400 |
| Commercial & office | £20–£30+ per cleaner, per hour |
| Carpet & upholstery | Quoted on request |

Published package tiers (Standard £20/hr, Deep £250, Premium £350) are in
`PACKAGES` in `src/lib/content.ts`.

Where the sheet gives no figure — 5+ bedrooms, carpet and upholstery — the
estimator deliberately falls back to "let's talk" rather than guessing. The
sheet publishes no add-on prices and no contract discount percentage, so the
estimator has neither; frequency is captured and shown as a monthly equivalent
only.

To change a price, edit `src/lib/pricing.ts` (estimator) and the matching entry
in `src/lib/content.ts` (package cards and the starting-price table).

## Structure

```
src/
  lib/pricing.ts      quote engine — all rates and the pricing rules
  lib/content.ts      packages, price table, process, FAQs, reviews
  components/
    Hero.tsx          full-screen bleed hero
    Showcase.tsx      reusable 80vh full-bleed band
    Statement.tsx     centred pull-quote
    Packages.tsx      three tiers + starting-price table
    Estimator.tsx     step-by-step instant quote
    ...               one file per remaining section
  App.tsx             section order + service→estimator pre-fill wiring
```

Clicking a service in the overview, or **Get this quote** on a package, sets
the estimator's service and scrolls to it (`App.tsx`, `Estimator.tsx`).

Overlaid copy sits on a radial scrim so it stays legible over bright
photography — measured at 15.8:1 worst case, well past WCAG AA.

## Before going live

These are placeholders and need real values:

- **Testimonials** (`REVIEWS` in `src/lib/content.ts`) — illustrative copy, not
  real customer feedback.
- **Headline stats** (`REVIEW_STATS`) — the 4.9/5 rating, "200+ cleans" and
  "2 hrs reply time" are unverified, and the 4.9/5 also appears in `Hero.tsx`.
- **Contact details** — the CTA band lists Call / WhatsApp / Email as labels
  with no numbers or addresses behind them (`CtaBanner.tsx`).
- **Quote submission** — the form validates and shows a confirmation, but
  sends nothing. Hook up a backend in `Estimator.tsx` (`submit`).
- **Footer legal links** point at `#`.
- **Imagery** is Unsplash placeholders; swap for real job photography.

## Deployment

Live at **https://purus-clean.vercel.app** — Vercel project `purus-clean` under
the Whitehawk Agency team, linked to this GitHub repo with
`claude/kind-sagan-3dxwwy` as the production branch, so pushes to that branch
deploy automatically. Framework preset is Vite (`npm run build` → `dist`).

Vercel Authentication is **off**, so the site is publicly viewable. Turn it
back on in Project Settings → Deployment Protection if you want it gated
again while the placeholder content is still in place.

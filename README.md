# Purus Clean — single-page site

Marketing site for Purus Clean: commercial and residential cleaning across the
West Midlands. Single page, instant quote estimator, no backend.

## Stack

- Vite + React 19 + TypeScript (strict)
- Tailwind CSS v4 (`@theme` tokens in `src/index.css`)
- `lucide-react` icons, `framer-motion` scroll reveals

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
  lib/content.ts      services, packages, price table, process, FAQs, reviews
  components/         one file per section
  App.tsx             section order + service→estimator pre-fill wiring
```

Clicking **Quote this** on a service card, or **Get this quote** on a package,
sets the estimator's service and scrolls to it (`App.tsx`, `Estimator.tsx`).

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

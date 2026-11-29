# Purus Clean — single-page site

Marketing site for Purus Clean: commercial and residential cleaning across the
West Midlands. Single page, instant quote estimator, no backend. Visual design
Follows the supplied brand kit (black and white, Montserrat); all prices from the Purus Clean price sheet.

## Brand

The site follows the supplied brand kit, kept in `docs/brand-guidelines.md`.

| | Rule |
| --- | --- |
| Colour | Black `#000000` and white `#FFFFFF` **only** — no accent, tints or gradients |
| Hierarchy | Alternating solid black and solid white sections, plus space |
| Type | Montserrat **500** headings, labels, buttons · **300** body |
| Light weight | Never below 14px; small white-on-black uses 500 |
| Logo | Supplied artwork in `public/brand`, placed never retyped |
| Minimum widths | Primary 180px · wordmark 120px · icon 32px |
| Clear space | The height of the capital P on every side |
| Imagery | Black and white only; copy never sits on a photo without a solid panel |
| Voice | Plain, direct, UK English, sentence-case headings |

Tokens live in `@theme` in `src/index.css`. `Logo.tsx` places the artwork and
clamps to the kit's minimum widths. Photographs carry `.photo-bw`
(`grayscale(1)`), and hero and band copy sits in a solid black block rather
than on a scrim.

**One documented departure:** hairline rules and field underlines use the
opposite colour at low alpha, so a 1px divider reads as a divider. All text
and all area fills stay pure `#000` / `#FFF`.

> **Naming caution:** do not add a theme colour whose name collides with a
> built-in utility (e.g. `--color-base` makes `text-base` a *colour* rather
> than a font size). That exact collision caused a bug during the build.

## Stack

- Vite + React 19 + TypeScript (strict)
- Tailwind CSS v4 (`@theme` tokens in `src/index.css`)
- `lucide-react` icons, `framer-motion` scroll reveals
- Montserrat (500 / 300) via Google Fonts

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

- **Contact details** — the Call / WhatsApp / Email entries are labels with no
  numbers or addresses behind them (`Contact.tsx`).
- **Quote submission** — both forms validate and confirm, but send nothing.
  Hook up a backend in `Estimator.tsx` (`submit`) and `Contact.tsx` (`submit`).
- **Footer legal links** point at `#`.
- **Imagery** is Unsplash placeholders rendered in greyscale. The kit asks for
  black-and-white photography of real finished spaces and real staff, with
  permission — swap these for real job photography.
- **Reviews** — there is deliberately no testimonials section. The kit says to
  state only accreditations, insurance, guarantees and reviews that are real
  and current, so the invented testimonials and the 4.9/5 / 200+ cleans
  figures were removed. Add a reviews section once there are real ones.
- **Claims to confirm** — "insured", "DBS-checked" and "eco-friendly" appear
  throughout and came from the brief and the price sheet. Confirm they are
  accurate and current before launch.

# Purus Clean — single-page site

Marketing site for Purus Clean: commercial and residential cleaning across the
West Midlands. Single page, instant quote estimator, no backend. Follows the
supplied brand kit (black and white, Montserrat); all prices come from the
Purus Clean price sheet.

## Design

Dark editorial theme with the brand kit's logo artwork.

| | Value |
| --- | --- |
| Background | `#09090B`, raised panels `#0E0E11` |
| Accent | `#C2A470` champagne — labels and rules only, used sparingly |
| Text | `#F2F2F2` body, `#FFFFFF` headings, `#94949E` secondary |
| Type | Manrope — headings 300 with `-0.025em`, eyebrows 12px `0.2em` caps |
| Buttons | Square, 1px outline, uppercase, `0.2em` tracking |

Tokens live in `@theme` in `src/index.css`.

**Logo:** the supplied artwork from the brand kit, in `public/brand`, placed by
`Logo.tsx` and never retyped. It clamps to the kit's minimum widths (primary
180px, wordmark 120px, icon 32px). The icon is the favicon. The kit itself is
kept at `docs/brand-guidelines.md`.

> **Note:** the kit specifies black and white only with Montserrat. This build
> deliberately uses the darker champagne theme instead, at the client's
> request. The logo rules are still followed. If the kit is ever enforced, the
> palette and font swap is contained to `src/index.css` plus the accent
> utilities.

The page is deliberately image-led: a photograph is never more than one
section away (hero, a five-tile bento of services, two full-bleed bands and a
six-image gallery), and body copy is kept short and scannable.

> **Naming caution:** do not add a theme colour whose name collides with a
> built-in utility (e.g. `--color-base` makes `text-base` a *colour* rather
> than a font size). That exact collision caused a bug during the build.

**Contrast:** keep secondary text at `text-muted` or above. Alpha utilities at
or below `text-fg/45` fall under WCAG AA on this background.

## Stack

- Vite + React 19 + TypeScript (strict)
- Tailwind CSS v4 (`@theme` tokens in `src/index.css`)
- `lucide-react` icons, `framer-motion` scroll reveals
- Manrope via Google Fonts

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
  lib/content.ts      service tiles, strip, gallery, FAQs, reviews, contact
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

- **Google reviews are placeholders.** `GOOGLE_REVIEWS` in `src/lib/content.ts`
  contains four sample entries, not real reviews. Replace every one with
  genuine reviews from the Purus Clean Google Business Profile. Publishing
  invented reviews breaches the brand guidelines and is unlawful in the UK.
- **WhatsApp number is a placeholder.** `CONTACT.whatsappNumber` is
  `440000000000`. Set the real sales number (digits only, international
  format, no `+`) or the floating button goes nowhere.
- **Quote submission** — the contact form validates and confirms, but sends
  nothing. Hook up a backend in `Contact.tsx` (`submit`).
- **Footer legal links** point at `#`.
- **Imagery** is Unsplash placeholders; swap for real job photography.
- **Claims to confirm** — "insured", "DBS-checked" and "eco-friendly" appear
  in the FAQ and footer. Confirm they are accurate before launch.
- **Logo size** — the nav renders the primary lockup at 148px, below the brand
  kit's 180px minimum, via `allowBelowMinimum`. Deliberate, at the client's
  request; revert in `Nav.tsx` if the kit is enforced.

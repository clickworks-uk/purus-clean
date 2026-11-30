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

**Motion:** `src/lib/motion.ts` holds a single `SPEED` multiplier (currently
`1.7`) that scales every scroll reveal's duration and stagger. Raise it to
make the site calmer, lower it to make it snappier — one number moves the
whole site together. CSS transition durations in `index.css` and the
`duration-*` utilities are tuned to match. Everything is bypassed under
`prefers-reduced-motion: reduce`.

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

Multi-page, client-side routed with React Router. `vercel.json` rewrites all
paths to `index.html` — without it, loading `/services` directly 404s.

| Route | Contents |
| --- | --- |
| `/` | Hero, statement + filmstrip, service tiles, Homes band, gallery, Workplaces band, Google reviews |
| `/services` | Masthead, service tiles, Google reviews carousel |
| `/homes` | Masthead, what's covered, gallery, enquire |
| `/workplaces` | Masthead, what's covered, imagery, enquire |
| `/reviews` | Google reviews carousel, then the social feed carousel |
| `/faqs` | All questions |
| `/contact` | The enquiry form — where every Enquire button leads |

```
src/
  pages/              one file per route
  components/         shared sections
  lib/content.ts      service tiles, strip, gallery, FAQs, reviews, social, contact
  App.tsx             routes
```

`ServiceTiles`, `Reviews` and `Faq` take a `headless` prop so they can drop
their own heading when the page already has a masthead.

## Before going live

- **Contact details are placeholders.** `CONTACT.addressLines`, `.phone` and
  `.email` in `src/lib/content.ts` literally read "Add your address" etc.
- **Google reviews are placeholders.** `GOOGLE_REVIEWS` holds four sample
  entries that say so on screen. Replace with genuine reviews from the Google
  Business Profile — publishing invented reviews breaches the brand
  guidelines and is unlawful in the UK.
- **Social feed is placeholder.** `SOCIAL_POSTS` is stock imagery with made-up
  captions, not a live feed. Wire it to the real accounts or swap the content.
- **WhatsApp number is a placeholder** (`440000000000`), so the floating
  button goes nowhere until `CONTACT.whatsappNumber` is set.
- **Form submission** — the enquiry form validates, accepts file attachments
  and confirms, but sends nothing. Hook up a backend in `EnquiryForm.tsx`
  (`submit`); the files are held in component state ready to post.
- **Bot protection** is a honeypot plus a minimum render time, not a visible
  challenge. Swap in Cloudflare Turnstile if you want one — it needs a site key.
- **Footer legal links** point at `#`.
- **Newsletter signup** validates the address and confirms, but stores nothing.
  Hook it up in `Newsletter.tsx` (`submit`).
- **Clickworks link** in the footer points at `https://clickworks.co.uk` —
  change it if that is not the right destination.
- **Imagery** is Unsplash placeholders.
- **Logo size** — the nav renders the primary lockup at 148px, below the kit's
  180px minimum, via `allowBelowMinimum`. Deliberate, at the client's request.

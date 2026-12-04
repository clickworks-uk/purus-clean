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
| `/feed` | Social feed carousel (`/reviews` redirects here) |
| `/faqs` | All questions |
| `/contact` | The enquiry form — where every Enquire button leads |
| `/privacy` | Privacy policy |
| `/terms` | Terms of use |

```
src/
  pages/              one file per route
  components/         shared sections
  lib/content.ts      service tiles, strip, gallery, FAQs, reviews, social, contact
  App.tsx             routes
```

`ServiceTiles`, `SocialFeed` and `Faq` take a `headless` prop so they can drop
their own heading when the page already has a masthead.

## Security & compliance

**Headers** are set in `vercel.json`: CSP, `X-Content-Type-Options`,
`Referrer-Policy`, `Permissions-Policy` and `X-Frame-Options`. HSTS comes from
Vercel. The CSP allows `'unsafe-inline'` for **styles only** — Framer Motion
writes inline style attributes — scripts are locked to `'self'`.

**Fonts are self-hosted** in `public/fonts` (one Manrope variable file per
subset, ~40 KB total). Loading them from Google's CDN sent every visitor's IP
to Google, which is an avoidable third-party transfer under UK GDPR.

**Third parties contacted at runtime:** `images.unsplash.com` only. No
cookies, no `localStorage`, no analytics — so no cookie banner is required
today. **Adding analytics changes that** and needs a PECR-compliant banner
where reject is as easy as accept.

### Form endpoints

`api/enquiry.ts` and `api/newsletter.ts` are Vercel Functions. They validate
server-side, rate-limit by IP, drop honeypot and too-fast submissions, cap
attachments (6 files, 2.5 MB total, extension allowlist) and escape all
user input before it reaches the email HTML.

They send through **Resend** and need three environment variables in Vercel:

| Variable | Example |
| --- | --- |
| `RESEND_API_KEY` | `re_...` |
| `ENQUIRY_TO_EMAIL` | `hello@getpurusclean.com` |
| `ENQUIRY_FROM_EMAIL` | a verified sender on your domain |

Set them as **server-side** variables. Anything prefixed `VITE_` is inlined
into the public bundle.

Until they are set the endpoints return `503 not_configured` and the form
tells the visitor it is not connected and to use WhatsApp — it never shows a
false success.

The IP rate limit is in-memory, so it is per-instance rather than global.
Move it to Vercel KV or Upstash if abuse becomes real.

## Before going live

- **No trading address yet.** `CONTACT.addressLines` is empty, so the address
  block on the contact page is hidden rather than showing placeholder text.
  Fill it in to bring the block back.
- **Google reviews are removed for now.** The carousel and its placeholder
  data were taken out rather than ship invented reviews, which breach the
  brand guidelines and are unlawful in the UK. To bring it back with real
  reviews, restore `src/components/Reviews.tsx` and `GOOGLE_REVIEWS` from
  commit `0585766` and re-add `<Reviews />` to `Home`, `Services` and a
  reviews page.
- **Social feed is placeholder.** `SOCIAL_POSTS` is stock imagery with made-up
  captions, not a live feed. Wire it to the real accounts or swap the content.
- **Set `ENQUIRY_TO_EMAIL` to `hello@getpurusclean.com`** so enquiries land in
  the same inbox the site advertises.
- **Set the Resend variables** (see Security & compliance) or the forms stay
  in their "not connected" state.
- **Fill in `LEGAL` in `src/lib/content.ts`** — entity name, registered
  address and ICO number. The company number (16758520) is set. Each line is omitted from the policies
  while empty, so nothing shows as a placeholder, but the privacy policy
  should name the controller and its ICO entry before you rely on it.
- **Have a solicitor review `/privacy` and `/terms`.** They are drafts written
  against what the site actually does, not legal advice.
- **Register with the ICO** (data protection fee, £52/yr at tier 1). Required
  for a UK business processing personal data.
- **Service terms** — `/terms` covers the website and enquiries only. The
  terms for the cleaning work itself (access, cancellation, damage, the
  guarantee) should be a separate document given to customers at booking.
- **Bot protection** is a honeypot, a minimum render time and an IP rate
  limit, all enforced server-side. Add Cloudflare Turnstile if a visible
  challenge is wanted — it needs a site key.
- **Newsletter signup** emails the opt-in. If a mailing list is added, store
  the address with a timestamp and source — PECR consent must be demonstrable.
- **Clickworks link** in the footer points at `https://clickworks.co.uk` —
  change it if that is not the right destination.
- **Imagery** is Unsplash placeholders.
- **Logo size** — the nav renders the primary lockup at 148px, below the kit's
  180px minimum, via `allowBelowMinimum`. Deliberate, at the client's request.

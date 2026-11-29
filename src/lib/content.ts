import type { ServiceId } from './pricing';

const img = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=75`;

/* ---------------------------------------------------------------- *
 * Service tiles — image-led, one short line each
 * ---------------------------------------------------------------- */

export interface ServiceTile {
  id: ServiceId;
  title: string;
  line: string;
  price: string;
  image: string;
  /** Tiles marked wide span two columns in the bento grid. */
  wide?: boolean;
}

export const SERVICE_TILES: ServiceTile[] = [
  {
    id: 'regular',
    title: 'Regular domestic',
    line: 'Weekly or fortnightly upkeep.',
    price: '£20 / hour',
    image: img('photo-1600210492486-724fe5c67fb0'),
    wide: true,
  },
  {
    id: 'deep',
    title: 'Deep clean',
    line: 'A full reset, top to bottom.',
    price: 'From £250',
    image: img('photo-1556911220-bff31c812dba'),
    wide: true,
  },
  {
    id: 'tenancy',
    title: 'End of tenancy',
    line: 'Inventory standard, deposit ready.',
    price: 'From £250',
    image: img('photo-1631049307264-da0ec9d70304'),
  },
  {
    id: 'carpet',
    title: 'Carpet & upholstery',
    line: 'Extraction cleaning for soft furnishings.',
    price: 'On request',
    image: img('photo-1555041469-a586c61ea9bc'),
  },
  {
    id: 'commercial',
    title: 'Commercial & office',
    line: 'Cleaned around your hours.',
    price: '£20–£30 / hour',
    image: img('photo-1604328698692-f76ea9498e76'),
  },
];

/** Full-bleed filmstrip under the opening statement. */
export const STRIP: { src: string; alt: string }[] = [
  { src: img('photo-1560448204-e02f11c3d0e2', 900), alt: 'A bright, freshly cleaned lounge' },
  { src: img('photo-1581578731548-c64695cc6952', 900), alt: 'Cleaning interior glass' },
  { src: img('photo-1497366754035-f200968a6e72', 900), alt: 'A clean, open-plan workspace' },
];

/* ---------------------------------------------------------------- *
 * Gallery — purely visual band
 * ---------------------------------------------------------------- */

export const GALLERY: { src: string; alt: string }[] = [
  { src: img('photo-1584622650111-993a426fbf0a', 900), alt: 'A spotless bathroom' },
  { src: img('photo-1522771739844-6a9f6d5f14af', 900), alt: 'A made-up bedroom after a changeover' },
  { src: img('photo-1628177142898-93e36e4e3a50', 900), alt: 'Eco-friendly products in use' },
  { src: img('photo-1598928506311-c55ded91a20c', 900), alt: 'A freshly cleaned living room' },
  { src: img('photo-1586023492125-27b2c045efd7', 900), alt: 'A tidy, styled corner of a room' },
  { src: img('photo-1502005229762-cf1b2da7c5d6', 900), alt: 'A bright, well-kept lounge' },
];

/* ---------------------------------------------------------------- *
 * Packages
 * ---------------------------------------------------------------- */

export interface Package {
  n: string;
  name: string;
  subtitle?: string;
  price: string;
  priceNote?: string;
  summary: string;
  includesLabel: string;
  includes: string[];
  bestFor: string;
  footnote?: string;
  featured?: boolean;
  service: ServiceId;
}

export const PACKAGES: Package[] = [
  {
    n: '01',
    name: 'Standard',
    price: '£20',
    priceNote: 'per hour, per cleaner',
    summary: 'Regular upkeep that keeps a property fresh.',
    includesLabel: 'Includes',
    includes: [
      'Vacuuming and mopping floors',
      'Dusting surfaces',
      'Kitchen and bathroom cleaning',
      'Bins, tidying and accessible surfaces',
    ],
    bestFor: 'Homes, regular clients, Airbnb and small offices.',
    footnote: 'Minimum booking: 2 hours',
    service: 'regular',
  },
  {
    n: '02',
    name: 'Deep clean',
    price: '£250',
    summary: 'A detailed, intensive clean for a complete refresh.',
    includesLabel: 'Everything in Standard, plus',
    includes: [
      'Deep kitchen clean',
      'Inside cupboards (when empty)',
      'Skirting boards, doors and frames',
      'Built-up dirt and grime removal',
      'Behind and under accessible furniture',
    ],
    bestFor: 'One-off and spring cleans, neglected properties.',
    featured: true,
    service: 'deep',
  },
  {
    n: '03',
    name: 'Premium',
    subtitle: 'Move-in / move-out',
    price: '£350',
    summary: 'Our most comprehensive top-to-bottom clean.',
    includesLabel: 'Everything in Deep clean, plus',
    includes: [
      'Full kitchen deep clean and oven',
      'Inside cupboards and drawers',
      'Deep bathroom sanitisation',
      'Internal windows',
      'Full property detail clean',
    ],
    bestFor: 'End of tenancy, landlords, tenants and Airbnb.',
    service: 'tenancy',
  },
];

export const PRICE_TABLE: {
  heading: string;
  note?: string;
  headline?: { value: string; unit: string };
  rows: { label: string; value: string }[];
}[] = [
  {
    heading: 'Regular cleaning',
    note: 'Minimum booking: 2 hours',
    headline: { value: '£20', unit: 'per hour, per cleaner' },
    rows: [],
  },
  {
    heading: 'Deep cleaning',
    rows: [
      { label: '1 bedroom', value: 'From £250' },
      { label: '2 bedrooms', value: 'From £300' },
      { label: '3 bedrooms', value: 'From £350' },
      { label: '4 bedrooms', value: 'From £400' },
    ],
  },
  {
    heading: 'End-of-tenancy',
    rows: [
      { label: '1 bedroom', value: 'From £250' },
      { label: '2 bedrooms', value: 'From £300' },
      { label: '3 bedrooms', value: 'From £350' },
      { label: '4 bedrooms', value: 'From £400' },
    ],
  },
  {
    heading: 'Commercial & office',
    note: 'Weekly and monthly contracts available',
    headline: { value: '£20–£30+', unit: 'per cleaner, per hour' },
    rows: [],
  },
];

/* ---------------------------------------------------------------- *
 * Short-form supporting content
 * ---------------------------------------------------------------- */

export const CREDENTIALS: { name: string; detail: string }[] = [
  { name: 'Fully insured', detail: 'Insured and reliable' },
  { name: 'Eco-friendly', detail: 'Safe, certified products' },
  { name: 'Vetted staff', detail: 'DBS-checked cleaners' },
  { name: 'Flexible', detail: 'Scheduling that suits you' },
];

export const PROCESS_STEPS: { step: string; title: string; body: string }[] = [
  { step: '01', title: 'Build your estimate', body: 'See our published rate on screen. No sales call needed.' },
  { step: '02', title: 'Confirm the details', body: 'Send your postcode and date. We come back to book it in.' },
  { step: '03', title: 'We clean', body: 'An insured, DBS-checked team works to your package checklist.' },
  { step: '04', title: 'You check the work', body: 'Anything missed, tell us and we come back and put it right.' },
];

/** Short, scannable — the long prose version read as a wall of text. */
export const COMPARISONS: { point: string; purus: string; others: string }[] = [
  { point: 'Pricing', purus: 'Published online, before you call', others: 'Quoted after a site visit' },
  { point: 'Your cleaner', purus: 'Insured, DBS-checked, consistent', others: 'Rotating agency staff' },
  { point: 'Products', purus: 'Eco-friendly, included', others: 'Harsh, or you supply them' },
  { point: 'Scope', purus: 'A written checklist per package', others: 'A vague "general clean"' },
];

export const FAQS: { q: string; a: string }[] = [
  {
    q: 'How does the £20 per hour rate work?',
    a: 'It is £20 per hour for each cleaner on site, minimum two hours. Two cleaners for two hours is £80 and halves the time.',
  },
  {
    q: 'Deep clean or end of tenancy?',
    a: 'A deep clean is an intensive refresh. End of tenancy is our Premium package: the same, plus oven, inside cupboards and drawers, internal windows and deep bathroom sanitisation.',
  },
  {
    q: 'Is the price on screen the price I pay?',
    a: 'It uses our published rates, so it reflects what we charge. We confirm the final figure once we know the size and condition of the property.',
  },
  {
    q: 'Are your products safe around children and pets?',
    a: 'Yes, we use eco-friendly products as standard. Tell us about any allergies when you book and we will adjust what we bring.',
  },
  {
    q: 'Which areas do you cover?',
    a: 'Birmingham, Solihull, Wolverhampton and the wider West Midlands. Send your postcode and we will confirm.',
  },
];

export const CONTACT = {
  areaLong: 'Homes, businesses and rental properties across the West Midlands',
  areaShort: 'West Midlands',
  tagline: 'Cleaning solutions',
};

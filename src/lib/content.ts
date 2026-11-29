import type { ServiceId } from './pricing';

/* ---------------------------------------------------------------- *
 * Services — the five lines of business from the Purus Clean sheet
 * ---------------------------------------------------------------- */

/* ---------------------------------------------------------------- *
 * Packages — the three published tiers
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
  /** Estimator service this tier maps to. */
  service: ServiceId;
  image: string;
  icon: 'brush' | 'sparkles' | 'crown';
}

export const PACKAGES: Package[] = [
  {
    n: '01',
    name: 'Standard Clean',
    price: '£20',
    priceNote: 'per hour, per cleaner',
    summary:
      'Perfect for regular maintenance and keeping your property fresh and tidy.',
    includesLabel: 'Includes',
    includes: [
      'Vacuuming and mopping floors',
      'Dusting surfaces',
      'Kitchen cleaning',
      'Bathroom cleaning',
      'Emptying bins',
      'General tidying',
      'Wiping accessible surfaces',
    ],
    bestFor: 'Homes, regular clients, Airbnb properties and small offices.',
    footnote: 'Minimum booking: 2 hours',
    service: 'regular',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=72',
    icon: 'brush',
  },
  {
    n: '02',
    name: 'Deep Clean',
    price: '£250',
    summary:
      'A detailed and intensive cleaning service designed to give your property a complete refresh.',
    includesLabel: 'Everything in Standard, plus',
    includes: [
      'Deep kitchen cleaning',
      'Inside cupboards (when empty)',
      'Detailed bathroom cleaning',
      'Skirting boards',
      'Doors and door frames',
      'Detailed dusting',
      'Built-up dirt and grime removal',
      'Cleaning behind and underneath accessible furniture',
    ],
    bestFor:
      'One-off cleans, spring cleans and properties needing extra attention.',
    featured: true,
    service: 'deep',
    image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=800&q=72',
    icon: 'sparkles',
  },
  {
    n: '03',
    name: 'Premium Clean',
    subtitle: 'Move-in / move-out',
    price: '£350',
    summary:
      'Our most comprehensive cleaning package, for properties requiring a complete top-to-bottom clean.',
    includesLabel: 'Everything in Deep Clean, plus',
    includes: [
      'Full kitchen deep clean',
      'Oven cleaning',
      'Inside cupboards and drawers',
      'Deep bathroom sanitisation',
      'Internal windows',
      'Detailed skirting boards and doors',
      'Full property detail clean',
    ],
    bestFor:
      'End-of-tenancy properties, landlords, tenants, Airbnb properties and people moving home.',
    service: 'tenancy',
    image: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=72',
    icon: 'crown',
  },
];

/** The published starting-price table. */
export const PRICE_TABLE: {
  heading: string;
  note?: string;
  icon: 'home' | 'sparkles' | 'key' | 'building';
  /** Shown large instead of rows, for the hourly entries. */
  headline?: { value: string; unit: string };
  rows: { label: string; value: string }[];
}[] = [
  {
    heading: 'Regular cleaning',
    icon: 'home',
    headline: { value: '£20', unit: 'per hour, per cleaner' },
    note: 'Minimum booking: 2 hours',
    rows: [],
  },
  {
    heading: 'Deep cleaning',
    icon: 'sparkles',
    rows: [
      { label: '1 bedroom', value: 'From £250' },
      { label: '2 bedrooms', value: 'From £300' },
      { label: '3 bedrooms', value: 'From £350' },
      { label: '4 bedrooms', value: 'From £400' },
    ],
  },
  {
    heading: 'End-of-tenancy cleaning',
    icon: 'key',
    rows: [
      { label: '1 bedroom', value: 'From £250' },
      { label: '2 bedrooms', value: 'From £300' },
      { label: '3 bedrooms', value: 'From £350' },
      { label: '4 bedrooms', value: 'From £400' },
    ],
  },
  {
    heading: 'Commercial & office',
    icon: 'building',
    note: 'Weekly and monthly contract packages available',
    headline: { value: '£20–£30+', unit: 'per cleaner, per hour' },
    rows: [],
  },
];

/* ---------------------------------------------------------------- *
 * Trust, process, comparison, FAQ
 * ---------------------------------------------------------------- */

export interface Credential {
  name: string;
  detail: string;
}

export const CREDENTIALS: Credential[] = [
  { name: 'FULLY INSURED', detail: 'Insured & reliable' },
  { name: 'ECO-FRIENDLY', detail: 'Safe, certified products' },
  { name: 'VETTED STAFF', detail: 'DBS-checked cleaners' },
  { name: 'FLEXIBLE', detail: 'Scheduling that suits you' },
];

export interface ProcessStep {
  step: string;
  title: string;
  body: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Build your estimate',
    body: 'Answer a few short questions and see our published rate on screen. No waiting on a sales call to find out the price.',
  },
  {
    step: '02',
    title: 'Confirm the details',
    body: 'Send it over with your postcode and preferred date. We come back by phone, WhatsApp or email to lock in the slot.',
  },
  {
    step: '03',
    title: 'We clean',
    body: 'An insured, DBS-checked team arrives with eco-friendly products and works to the checklist for your package.',
  },
  {
    step: '04',
    title: 'You check the work',
    body: 'Walk the property with us or send feedback afterwards. If something has been missed, we come back and put it right.',
  },
];

export interface Comparison {
  point: string;
  purus: string;
  others: string;
}

export const COMPARISONS: Comparison[] = [
  {
    point: 'What it costs',
    purus: 'Published rates — £20 an hour, deep cleans from £250 — on the website before you call',
    others: 'Prices quoted only after a site visit and a follow-up call',
  },
  {
    point: 'Who turns up',
    purus: 'Insured, DBS-checked cleaners working to the checklist for your package',
    others: 'A rotating pool of subcontracted agency staff',
  },
  {
    point: 'Products',
    purus: 'Eco-friendly products included in the price, safe around children and pets',
    others: 'Harsh chemicals, or you supply your own',
  },
  {
    point: 'What you get',
    purus: 'A written checklist per package, so you know exactly what is covered',
    others: 'A vague "general clean" with the scope left open',
  },
  {
    point: 'Scheduling',
    purus: 'Weekly, fortnightly, monthly or one-off — including out of hours for commercial sites',
    others: 'Fixed weekday slots that work around the contractor, not you',
  },
];

export interface Faq {
  q: string;
  a: string;
}

export const FAQS: Faq[] = [
  {
    q: 'How does the £20 per hour rate work?',
    a: 'It is £20 per hour for each cleaner on site, with a minimum booking of two hours. So a two-hour visit from one cleaner is £40; sending two cleaners for two hours is £80 and gets the job done in half the time.',
  },
  {
    q: 'What is the difference between a deep clean and end-of-tenancy?',
    a: 'A deep clean is an intensive refresh — skirting boards, door frames, built-up grime and behind the furniture. End-of-tenancy is our Premium package: everything in the deep clean plus the full kitchen, oven, inside cupboards and drawers, internal windows and deep bathroom sanitisation.',
  },
  {
    q: 'Is the price on screen the price I pay?',
    a: 'The estimator uses our published rates, so it reflects what we actually charge. We confirm the final figure once we know the size and condition of the property — and we will always tell you before anything changes.',
  },
  {
    q: 'Are your products safe around children and pets?',
    a: 'Yes. We use eco-friendly products as standard. If anyone in the household has a specific allergy or sensitivity, mention it when you book and we will adjust what we bring.',
  },
  {
    q: 'Which areas do you cover?',
    a: 'We serve homes, businesses and rental properties across the West Midlands. Send us your postcode with your enquiry and we will confirm cover straight away.',
  },
  {
    q: 'Do you clean Airbnb and rental changeovers?',
    a: 'Regularly. The Standard package suits routine changeovers, and the Premium move-in / move-out package is built for full turnarounds between tenancies.',
  },
];

export interface Review {
  quote: string;
  name: string;
  role: string;
  location: string;
}

/**
 * PLACEHOLDER testimonials — illustrative copy, not real customer
 * feedback. Replace with genuine reviews before going live.
 */
export const REVIEWS: Review[] = [
  {
    quote:
      'We moved our three floors over to Purus after two years of chasing a previous contractor. Nine months in and I have not had to send a single complaint email.',
    name: 'Rachel Okonjo',
    role: 'Office Manager',
    location: 'Birmingham',
  },
  {
    quote:
      'The end-of-tenancy clean got our full deposit back with no deductions at all. The agent actually asked who we had used.',
    name: 'Tom Bradshaw',
    role: 'Tenant',
    location: 'Solihull',
  },
  {
    quote:
      'Same cleaner every fortnight for over a year. She knows the house, knows what matters to us, and the price has never moved.',
    name: 'Priya Shah',
    role: 'Homeowner',
    location: 'Wolverhampton',
  },
];

/** PLACEHOLDER headline figures — confirm before publishing. */
export const REVIEW_STATS = [
  { value: '4.9/5', label: 'Average rating' },
  { value: '200+', label: 'Cleans completed' },
  { value: '100%', label: 'Satisfaction guarantee' },
  { value: '2 hrs', label: 'Average reply time' },
];

export const CONTACT = {
  areaLong: 'Homes, businesses and rental properties across the West Midlands',
  areaShort: 'West Midlands',
  tagline: 'Clean spaces. Pure results.',
};

const img = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=75`;

/* ---------------------------------------------------------------- *
 * Services
 *
 * No prices anywhere on the site — enquiries are quoted directly.
 * ---------------------------------------------------------------- */

export type ServiceId =
  | 'regular'
  | 'deep'
  | 'tenancy'
  | 'carpet'
  | 'commercial';

export const SERVICE_NAMES: { id: ServiceId; name: string }[] = [
  { id: 'regular', name: 'Regular domestic cleaning' },
  { id: 'deep', name: 'Deep cleaning' },
  { id: 'tenancy', name: 'End-of-tenancy cleaning' },
  { id: 'carpet', name: 'Carpet & upholstery cleaning' },
  { id: 'commercial', name: 'Commercial & office cleaning' },
];

export interface ServiceTile {
  id: ServiceId;
  title: string;
  line: string;
  image: string;
  wide?: boolean;
}

export const SERVICE_TILES: ServiceTile[] = [
  {
    id: 'regular',
    title: 'Regular domestic',
    line: 'Weekly or fortnightly upkeep.',
    image: img('photo-1600210492486-724fe5c67fb0'),
    wide: true,
  },
  {
    id: 'deep',
    title: 'Deep clean',
    line: 'A full reset, top to bottom.',
    image: img('photo-1556911220-bff31c812dba'),
    wide: true,
  },
  {
    id: 'tenancy',
    title: 'End of tenancy',
    line: 'Inventory standard, deposit ready.',
    image: img('photo-1631049307264-da0ec9d70304'),
  },
  {
    id: 'carpet',
    title: 'Carpet & upholstery',
    line: 'Extraction cleaning for soft furnishings.',
    image: img('photo-1555041469-a586c61ea9bc'),
  },
  {
    id: 'commercial',
    title: 'Commercial & office',
    line: 'Cleaned around your hours.',
    image: img('photo-1604328698692-f76ea9498e76'),
  },
];

/** Full-bleed filmstrip under the opening statement. */
export const STRIP: { src: string; alt: string }[] = [
  { src: img('photo-1560448204-e02f11c3d0e2', 900), alt: 'A bright, freshly cleaned lounge' },
  { src: img('photo-1581578731548-c64695cc6952', 900), alt: 'Cleaning interior glass' },
  { src: img('photo-1497366754035-f200968a6e72', 900), alt: 'A clean, open-plan workspace' },
];

export const GALLERY: { src: string; alt: string }[] = [
  { src: img('photo-1584622650111-993a426fbf0a', 900), alt: 'A spotless bathroom' },
  { src: img('photo-1522771739844-6a9f6d5f14af', 900), alt: 'A made-up bedroom after a changeover' },
  { src: img('photo-1628177142898-93e36e4e3a50', 900), alt: 'Eco-friendly products in use' },
  { src: img('photo-1598928506311-c55ded91a20c', 900), alt: 'A freshly cleaned living room' },
  { src: img('photo-1586023492125-27b2c045efd7', 900), alt: 'A tidy, styled corner of a room' },
  { src: img('photo-1502005229762-cf1b2da7c5d6', 900), alt: 'A bright, well-kept lounge' },
];

/* ---------------------------------------------------------------- *
 * FAQ
 * ---------------------------------------------------------------- */

export const FAQS: { q: string; a: string }[] = [
  {
    q: 'Do I need to provide products or equipment?',
    a: 'No. Our teams arrive with everything, including eco-friendly products and our own machines. If you would rather we used something of your own, leave it out and let us know.',
  },
  {
    q: 'What products do you use?',
    a: 'Eco-friendly, fragrance-light products that are safe around children and pets once dry. Tell us about any allergies or sensitivities and we will adjust what we bring.',
  },
  {
    q: 'Will I have the same team every week?',
    a: 'Wherever possible, yes. Regular customers are assigned a consistent cleaner or team who learn the property. If someone is away we arrange cover and tell you beforehand.',
  },
  {
    q: 'How is payment handled?',
    a: 'We invoice after the visit, or monthly for ongoing contracts, by bank transfer or card. Nothing is taken before the work is done.',
  },
  {
    q: 'How do you handle keys and home security?',
    a: 'Many customers give us a key or a smart-lock code. Keys are tagged by reference number only, never by address, and kept in a safe at our office. You can withdraw access at any time.',
  },
  {
    q: 'What happens after the first clean?',
    a: 'We walk the property with you, or send a short summary if you are out. If anything was missed, tell us and we will come back and put it right, then set up whatever schedule suits you.',
  },
  {
    q: 'What areas do you cover?',
    a: 'Birmingham, Solihull, Wolverhampton and the wider West Midlands. Send your postcode with an enquiry and we will confirm straight away.',
  },
];

/* ---------------------------------------------------------------- *
 * Google reviews
 *
 * PLACEHOLDER CONTENT — these are not real customer reviews. Replace
 * every entry with genuine reviews from the Purus Clean Google Business
 * Profile before this site goes live. Publishing invented reviews is
 * both against the brand guidelines and unlawful in the UK.
 * ---------------------------------------------------------------- */

export interface Review {
  quote: string;
  name: string;
  meta: string;
  stars: number;
}

export const GOOGLE_REVIEWS: Review[] = [
  {
    quote: 'Placeholder review. Replace with a genuine Google review before launch.',
    name: 'Sample reviewer',
    meta: 'Google review · placeholder',
    stars: 5,
  },
  {
    quote: 'Placeholder review. Replace with a genuine Google review before launch.',
    name: 'Sample reviewer',
    meta: 'Google review · placeholder',
    stars: 5,
  },
  {
    quote: 'Placeholder review. Replace with a genuine Google review before launch.',
    name: 'Sample reviewer',
    meta: 'Google review · placeholder',
    stars: 5,
  },
  {
    quote: 'Placeholder review. Replace with a genuine Google review before launch.',
    name: 'Sample reviewer',
    meta: 'Google review · placeholder',
    stars: 5,
  },
];

/* ---------------------------------------------------------------- *
 * Contact
 * ---------------------------------------------------------------- */

export const SOCIAL_POSTS: {
  src: string;
  caption: string;
  platform: 'instagram' | 'facebook' | 'tiktok';
}[] = [
  { src: img('photo-1584622650111-993a426fbf0a', 800), caption: 'Bathroom reset in Solihull.', platform: 'instagram' },
  { src: img('photo-1556911220-bff31c812dba', 800), caption: 'Kitchen deep clean, Birmingham.', platform: 'instagram' },
  { src: img('photo-1522771739844-6a9f6d5f14af', 800), caption: 'Changeover done before check-in.', platform: 'facebook' },
  { src: img('photo-1497366754035-f200968a6e72', 800), caption: 'Office contract, out of hours.', platform: 'instagram' },
  { src: img('photo-1586023492125-27b2c045efd7', 800), caption: 'Little details matter.', platform: 'tiktok' },
  { src: img('photo-1598928506311-c55ded91a20c', 800), caption: 'Living room, end of tenancy.', platform: 'facebook' },
];

export const CONTACT = {
  areaLong: 'Homes, businesses and rental properties across the West Midlands',
  areaShort: 'West Midlands',
  tagline: 'Cleaning solutions',
  /** wa.me wants digits only: country code, no leading zero, no plus. */
  whatsappNumber: '447888000718',
  whatsappMessage: 'Hi Purus Clean, I would like a quote for a clean.',
  /** Shown to the reader. */
  phone: '+44 7888 000718',
  /** tel: target — no spaces. */
  phoneHref: '+447888000718',
  email: 'hello@getpurusclean.com',
  /**
   * No trading address supplied yet. The block is hidden while this is
   * empty rather than showing placeholder text on a live page.
   */
  addressLines: [] as string[],
};

/** File types the enquiry form accepts. */
export const UPLOAD_TYPES = 'PDF, DOC/DOCX, XLS/CSV, JPG/JPEG, PNG, GIF';

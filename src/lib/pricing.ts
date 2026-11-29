/**
 * Purus Clean — instant quote engine.
 *
 * EVERY figure in this file is taken from the Purus Clean price sheet:
 *   - Standard / regular clean ....... £20 per hour, per cleaner (min 2 hours)
 *   - Deep clean ..................... 1 bed £250 · 2 bed £300 · 3 bed £350 · 4 bed £400
 *   - End-of-tenancy clean ........... 1 bed £250 · 2 bed £300 · 3 bed £350 · 4 bed £400
 *   - Commercial & office ............ £20–£30+ per cleaner, per hour
 *
 * Nothing here is invented. Where the price sheet gives no figure
 * (5+ bedrooms, carpet & upholstery) the estimator asks for a survey
 * rather than guessing.
 */

export type PropertyType = 'residential' | 'commercial';

export type ServiceId =
  | 'regular'
  | 'deep'
  | 'tenancy'
  | 'carpet'
  | 'commercial';

export type FrequencyId = 'weekly' | 'fortnightly' | 'monthly' | 'onceoff';

/* ---------------------------------------------------------------- *
 * Rates from the price sheet
 * ---------------------------------------------------------------- */

export const HOURLY_RATE = 20;
export const MIN_HOURS = 2;

export const COMMERCIAL_RATE_MIN = 20;
export const COMMERCIAL_RATE_MAX = 30;

/** Bedroom ladder, shared by deep cleans and end-of-tenancy cleans. */
export const BEDROOM_LADDER: Record<number, number> = {
  1: 250,
  2: 300,
  3: 350,
  4: 400,
};

/** Bedroom counts we can price online. Anything larger goes to survey. */
export const PRICEABLE_BEDROOMS = [1, 2, 3, 4] as const;

/* ---------------------------------------------------------------- *
 * Services
 * ---------------------------------------------------------------- */

export interface ServiceDef {
  id: ServiceId;
  name: string;
  short: string;
  blurb: string;
  track: PropertyType | 'both';
  /** How this service is priced. */
  model: 'hourly' | 'bedrooms' | 'survey';
  /** Can it be booked on a repeating schedule? */
  recurring: boolean;
  /** Label for the card, straight from the price sheet. */
  fromLabel: string;
}

export const SERVICES: ServiceDef[] = [
  {
    id: 'regular',
    name: 'Regular domestic cleaning',
    short: 'Regular clean',
    blurb: 'Routine upkeep that keeps the place fresh — vacuuming, kitchens, bathrooms, bins and surfaces.',
    track: 'residential',
    model: 'hourly',
    recurring: true,
    fromLabel: '£20 per hour, per cleaner',
  },
  {
    id: 'deep',
    name: 'Deep cleaning',
    short: 'Deep clean',
    blurb: 'A detailed, intensive reset — skirting boards, door frames, built-up grime and behind the furniture.',
    track: 'residential',
    model: 'bedrooms',
    recurring: false,
    fromLabel: 'From £250',
  },
  {
    id: 'tenancy',
    name: 'End-of-tenancy cleaning',
    short: 'End of tenancy',
    blurb: 'Our most comprehensive top-to-bottom clean, including oven, internal windows and inside cupboards.',
    track: 'residential',
    model: 'bedrooms',
    recurring: false,
    fromLabel: 'From £250',
  },
  {
    id: 'carpet',
    name: 'Carpet & upholstery cleaning',
    short: 'Carpet & upholstery',
    blurb: 'Deep extraction for carpets, rugs and soft furnishings. Priced on the room count and fabric.',
    track: 'both',
    model: 'survey',
    recurring: false,
    fromLabel: 'Quoted on request',
  },
  {
    id: 'commercial',
    name: 'Commercial & office cleaning',
    short: 'Commercial',
    blurb: 'Offices, retail units and workspaces, cleaned around your hours on a weekly or monthly contract.',
    track: 'commercial',
    model: 'hourly',
    recurring: true,
    fromLabel: '£20–£30+ per cleaner, per hour',
  },
];

export const getService = (id: ServiceId): ServiceDef =>
  SERVICES.find((s) => s.id === id) ?? SERVICES[0];

/* ---------------------------------------------------------------- *
 * Frequency
 *
 * The price sheet quotes one hourly rate and advertises "weekly and
 * monthly contract packages" without publishing a discount, so we do
 * NOT apply a percentage here. Frequency is captured for the booking
 * and shown as a monthly equivalent instead.
 * ---------------------------------------------------------------- */

export interface Frequency {
  id: FrequencyId;
  name: string;
  note: string;
  /** Average visits per month, used for the monthly equivalent. */
  visitsPerMonth: number;
}

export const FREQUENCIES: Frequency[] = [
  { id: 'weekly', name: 'Weekly', note: 'Most popular', visitsPerMonth: 4.33 },
  { id: 'fortnightly', name: 'Fortnightly', note: 'Steady upkeep', visitsPerMonth: 2.17 },
  { id: 'monthly', name: 'Monthly', note: 'Light touch', visitsPerMonth: 1 },
  { id: 'onceoff', name: 'One-off', note: 'No commitment', visitsPerMonth: 0 },
];

/* ---------------------------------------------------------------- *
 * Quote
 * ---------------------------------------------------------------- */

export interface QuoteLine {
  label: string;
  value: string;
}

export interface Quote {
  /** Headline figure in whole pounds. Zero when a survey is needed. */
  total: number;
  /** Upper bound, where the sheet quotes a range (commercial). */
  totalMax?: number;
  unit: string;
  lines: QuoteLine[];
  secondary?: string;
  requiresSurvey: boolean;
  surveyReason?: string;
}

export interface QuoteInput {
  property: PropertyType;
  service: ServiceId;
  /** Residential bedroom count for ladder-priced services. */
  bedrooms: number;
  /** Hours on site for hourly-priced services. */
  hours: number;
  /** Number of cleaners attending, for hourly-priced services. */
  cleaners: number;
  frequency: FrequencyId;
}

const gbp = (n: number) => `£${Math.round(n)}`;

export function buildQuote(input: QuoteInput): Quote {
  const svc = getService(input.service);
  const freq = FREQUENCIES.find((f) => f.id === input.frequency) ?? FREQUENCIES[3];

  /* --- Services we do not publish a price for --- */
  if (svc.model === 'survey') {
    return {
      total: 0,
      unit: '',
      lines: [],
      requiresSurvey: true,
      surveyReason:
        'Carpet and upholstery work is priced on the number of rooms and the fabric, so we quote it after a quick chat rather than online.',
    };
  }

  /* --- Bedroom ladder: deep clean and end of tenancy --- */
  if (svc.model === 'bedrooms') {
    const price = BEDROOM_LADDER[input.bedrooms];
    if (price === undefined) {
      return {
        total: 0,
        unit: '',
        lines: [],
        requiresSurvey: true,
        surveyReason:
          'Our published prices run up to four bedrooms. For larger properties we price on a short survey so the quote is accurate.',
      };
    }
    return {
      total: price,
      unit: 'one-off',
      lines: [
        { label: svc.name, value: gbp(price) },
        {
          label: `${input.bedrooms} bedroom${input.bedrooms > 1 ? 's' : ''}`,
          value: 'included',
        },
        { label: 'Products & equipment', value: 'included' },
      ],
      secondary: 'Fixed price — not an hourly rate',
      requiresSurvey: false,
    };
  }

  /* --- Hourly: regular domestic and commercial --- */
  const hours = Math.max(MIN_HOURS, input.hours);
  const cleaners = Math.max(1, input.cleaners);
  const isCommercial = svc.id === 'commercial';

  const rateLow = isCommercial ? COMMERCIAL_RATE_MIN : HOURLY_RATE;
  const rateHigh = isCommercial ? COMMERCIAL_RATE_MAX : HOURLY_RATE;

  const total = rateLow * hours * cleaners;
  const totalMax = isCommercial ? rateHigh * hours * cleaners : undefined;

  const lines: QuoteLine[] = [
    {
      label: 'Rate',
      value: isCommercial
        ? `£${COMMERCIAL_RATE_MIN}–£${COMMERCIAL_RATE_MAX}+ per cleaner / hour`
        : `£${HOURLY_RATE} per cleaner / hour`,
    },
    { label: 'Time on site', value: `${hours} hour${hours > 1 ? 's' : ''}` },
    { label: 'Cleaners attending', value: `${cleaners}` },
  ];
  if (!isCommercial) {
    lines.push({ label: 'Minimum booking', value: `${MIN_HOURS} hours` });
  }

  let secondary: string | undefined;
  if (freq.visitsPerMonth > 0) {
    const monthlyLow = total * freq.visitsPerMonth;
    secondary = totalMax
      ? `≈ ${gbp(monthlyLow)}–${gbp(totalMax * freq.visitsPerMonth)} per month at ${freq.name.toLowerCase()} visits`
      : `≈ ${gbp(monthlyLow)} per month at ${freq.name.toLowerCase()} visits`;
  }

  return {
    total: Math.round(total),
    totalMax: totalMax ? Math.round(totalMax) : undefined,
    unit: freq.visitsPerMonth > 0 ? 'per visit' : 'one-off',
    lines,
    secondary,
    requiresSurvey: false,
  };
}

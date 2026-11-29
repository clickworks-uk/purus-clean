import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  Home,
  Minus,
  Plus,
  PhoneCall,
  CalendarCheck,
  Info,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  FREQUENCIES,
  SERVICES,
  buildQuote,
  getService,
  MIN_HOURS,
  PRICEABLE_BEDROOMS,
} from '../lib/pricing';
import type { FrequencyId, PropertyType, ServiceId } from '../lib/pricing';
import { Section, SectionHeader } from './Section';

interface Props {
  /** Service chosen from a card elsewhere on the page. */
  preset: { id: ServiceId; nonce: number } | null;
}

interface Details {
  name: string;
  email: string;
  phone: string;
  postcode: string;
  date: string;
  notes: string;
}

const EMPTY_DETAILS: Details = {
  name: '',
  email: '',
  phone: '',
  postcode: '',
  date: '',
  notes: '',
};

const UK_POSTCODE =
  /^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i;

export default function Estimator({ preset }: Props) {
  const reduce = useReducedMotion();

  const [step, setStep] = useState(0);
  const [property, setProperty] = useState<PropertyType>('residential');
  const [service, setService] = useState<ServiceId>('regular');
  const [bedrooms, setBedrooms] = useState(2);
  const [hours, setHours] = useState(3);
  const [cleaners, setCleaners] = useState(1);
  const [frequency, setFrequency] = useState<FrequencyId>('fortnightly');
  const [details, setDetails] = useState<Details>(EMPTY_DETAILS);
  const [submitted, setSubmitted] = useState(false);
  const [touched, setTouched] = useState(false);

  const svc = getService(service);

  /* A service card elsewhere on the page was clicked. */
  useEffect(() => {
    if (!preset) return;
    const chosen = getService(preset.id);
    setProperty(chosen.track === 'commercial' ? 'commercial' : 'residential');
    setService(preset.id);
    setFrequency(chosen.recurring ? 'fortnightly' : 'onceoff');
    setStep(1);
    setSubmitted(false);
  }, [preset]);

  /* Keep service and property type consistent. */
  useEffect(() => {
    if (svc.track !== 'both' && svc.track !== property) {
      // Prefer a service built for this track over one offered to both,
      // so picking "Commercial" does not land on carpet cleaning.
      const next =
        SERVICES.find((s) => s.track === property) ??
        SERVICES.find((s) => s.track === 'both');
      if (next) setService(next.id);
    }
  }, [property, svc.track]);

  /* One-off services cannot be scheduled. */
  useEffect(() => {
    if (!svc.recurring && frequency !== 'onceoff') setFrequency('onceoff');
  }, [svc.recurring, frequency]);

  const quote = useMemo(
    () => buildQuote({ property, service, bedrooms, hours, cleaners, frequency }),
    [property, service, bedrooms, hours, cleaners, frequency],
  );

  // Track-specific services first, then the ones offered to both.
  const availableServices = [
    ...SERVICES.filter((s) => s.track === property),
    ...SERVICES.filter((s) => s.track === 'both'),
  ];

  /* Steps are built dynamically — one-off jobs skip the frequency step. */
  const steps = useMemo(() => {
    const list: { key: string; label: string }[] = [
      { key: 'property', label: 'Property' },
      { key: 'service', label: 'Service' },
      { key: 'size', label: svc.model === 'bedrooms' ? 'Bedrooms' : 'Hours' },
    ];
    if (svc.recurring) list.push({ key: 'frequency', label: 'Frequency' });
    list.push({ key: 'details', label: 'Your details' });
    return list;
  }, [svc.model, svc.recurring]);

  const clampedStep = Math.min(step, steps.length - 1);
  const current = steps[clampedStep];
  const isLast = clampedStep === steps.length - 1;

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(details.email.trim());
  const postcodeOk = UK_POSTCODE.test(details.postcode.trim());
  const detailsOk = details.name.trim().length > 1 && emailOk && postcodeOk;

  const go = (dir: 1 | -1) => {
    setTouched(false);
    setStep((s) => Math.max(0, Math.min(steps.length - 1, s + dir)));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (!detailsOk) return;
    // No backend in this build — the handler is the integration point.
    setSubmitted(true);
  };

  const fade = reduce
    ? {}
    : {
        initial: { opacity: 0, x: 14 },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: -14 },
        transition: { duration: 0.25 },
      };

  return (
    <Section id="quote" width="wide" raised>
      <SectionHeader
        eyebrow="Instant estimate"
        title="Build your quote in under a minute"
        lede="Answer a few questions and watch the price update as you go. Built on our published rates — no sign-up, no sales call to find out what it costs."
      />

      <div className="mt-14 grid gap-6 lg:grid-cols-[1.35fr_1fr] lg:gap-8">
        {/* ============ Wizard ============ */}
        <div className="min-w-0 border border-line bg-ink p-7 sm:p-10">
          {/* Progress */}
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-2">
            {steps.map((s, i) => {
              const done = i < clampedStep;
              const active = i === clampedStep;
              return (
                <li key={s.key} className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => i <= clampedStep && setStep(i)}
                    disabled={i > clampedStep}
                    className={`flex items-center gap-2.5 py-1.5 text-[0.6875rem] uppercase tracking-[0.16em] transition-colors ${
                      active
                        ? 'text-accent'
                        : done
                          ? 'text-fg/70 hover:text-accent'
                          : 'text-muted'
                    }`}
                  >
                    <span
                      className={`grid h-5 w-5 place-items-center rounded-full text-[0.625rem] font-bold ${
                        active
                          ? 'border border-accent text-accent'
                          : done
                            ? 'border border-accent/50 text-accent/70'
                            : 'border border-line text-muted'
                      }`}
                    >
                      {done ? <Check className="h-3 w-3" strokeWidth={3.5} /> : i + 1}
                    </span>
                    {s.label}
                  </button>
                  {i < steps.length - 1 && (
                    <span aria-hidden className="hidden h-px w-5 bg-line sm:block" />
                  )}
                </li>
              );
            })}
          </ol>

          <div className="mt-7 min-h-[320px]">
            <AnimatePresence mode="wait">
              <motion.div key={current.key} {...fade}>
                {/* ---------- Property type ---------- */}
                {current.key === 'property' && (
                  <Field
                    legend="What kind of property is it?"
                    hint="This decides which services and rates we show you."
                  >
                    <div className="grid gap-3 sm:grid-cols-2">
                      {(
                        [
                          {
                            id: 'residential' as const,
                            label: 'Residential',
                            sub: 'House, flat or rental property',
                            Icon: Home,
                          },
                          {
                            id: 'commercial' as const,
                            label: 'Commercial',
                            sub: 'Office, retail unit or workspace',
                            Icon: Building2,
                          },
                        ]
                      ).map((o) => (
                        <Choice
                          key={o.id}
                          selected={property === o.id}
                          onClick={() => setProperty(o.id)}
                          title={o.label}
                          sub={o.sub}
                          icon={<o.Icon className="h-5 w-5" strokeWidth={2.2} />}
                        />
                      ))}
                    </div>
                  </Field>
                )}

                {/* ---------- Service ---------- */}
                {current.key === 'service' && (
                  <Field
                    legend="Which service do you need?"
                    hint="Not sure? Pick the closest — we will confirm before booking."
                  >
                    <div className="grid gap-3 sm:grid-cols-2">
                      {availableServices.map((s) => (
                        <Choice
                          key={s.id}
                          selected={service === s.id}
                          onClick={() => setService(s.id)}
                          title={s.short}
                          sub={s.fromLabel}
                        />
                      ))}
                    </div>
                  </Field>
                )}

                {/* ---------- Size ---------- */}
                {current.key === 'size' && svc.model === 'bedrooms' && (
                  <Field
                    legend="How many bedrooms?"
                    hint="Reception rooms, kitchen and bathrooms are included in the price."
                  >
                    <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
                      {[...PRICEABLE_BEDROOMS, 5].map((n) => (
                        <button
                          key={n}
                          type="button"
                          onClick={() => setBedrooms(n)}
                          className={`border px-3 py-5 text-center transition-all duration-300 ${
                            bedrooms === n
                              ? 'border-accent bg-accent/10 text-fg-pure'
                              : 'border-line text-fg/70 hover:border-accent/50'
                          }`}
                        >
                          <span className="block text-xl font-extralight">
                            {n === 5 ? '5+' : n}
                          </span>
                          <span
                            className={`mt-1.5 block text-[0.625rem] uppercase tracking-[0.14em] ${
                              bedrooms === n ? 'text-accent' : 'text-muted'
                            }`}
                          >
                            {n === 5 ? 'survey' : n === 1 ? 'bedroom' : 'bedrooms'}
                          </span>
                        </button>
                      ))}
                    </div>
                  </Field>
                )}

                {current.key === 'size' && svc.model === 'hourly' && (
                  <Field
                    legend="How long do you need us?"
                    hint={`Charged per cleaner, per hour. Minimum booking ${MIN_HOURS} hours.`}
                  >
                    <div className="space-y-4">
                      <Stepper
                        label="Hours on site"
                        value={hours}
                        min={MIN_HOURS}
                        max={12}
                        suffix={hours === 1 ? 'hour' : 'hours'}
                        onChange={setHours}
                      />
                      <Stepper
                        label="Cleaners attending"
                        value={cleaners}
                        min={1}
                        max={6}
                        suffix={cleaners === 1 ? 'cleaner' : 'cleaners'}
                        onChange={setCleaners}
                      />
                      <p className="flex items-start gap-2.5 border-l border-accent/50 py-1 pl-4 text-[0.8125rem] font-light leading-relaxed text-accent/85">
                        <Info className="mt-0.5 h-4 w-4 shrink-0" />
                        Two cleaners for half the time costs the same and gets you
                        your space back sooner.
                      </p>
                    </div>
                  </Field>
                )}

                {current.key === 'size' && svc.model === 'survey' && (
                  <Field
                    legend="Tell us about the job"
                    hint="Carpet and upholstery work is priced on rooms and fabric."
                  >
                    <p className="border-l border-line py-1 pl-5 text-[0.9375rem] font-light leading-relaxed text-muted">
                      We do not publish a fixed rate for this one because the
                      price depends on the number of rooms, the fabric and the
                      condition. Carry on to the next step and we will come back
                      to you with a firm figure.
                    </p>
                  </Field>
                )}

                {/* ---------- Frequency ---------- */}
                {current.key === 'frequency' && (
                  <Field
                    legend="How often should we come?"
                    hint="Weekly and monthly contract packages are available for commercial sites."
                  >
                    <div className="grid gap-3 sm:grid-cols-2">
                      {FREQUENCIES.map((f) => (
                        <Choice
                          key={f.id}
                          selected={frequency === f.id}
                          onClick={() => setFrequency(f.id)}
                          title={f.name}
                          sub={f.note}
                        />
                      ))}
                    </div>
                  </Field>
                )}

                {/* ---------- Details ---------- */}
                {current.key === 'details' && !submitted && (
                  <form onSubmit={submit} noValidate>
                    <Field
                      legend="Where shall we send it?"
                      hint="We will confirm your slot by phone, WhatsApp or email."
                    >
                      <div className="grid gap-3.5 sm:grid-cols-2">
                        <Input
                          label="Full name"
                          value={details.name}
                          onChange={(v) => setDetails({ ...details, name: v })}
                          required
                          invalid={touched && details.name.trim().length < 2}
                          autoComplete="name"
                        />
                        <Input
                          label="Email address"
                          type="email"
                          value={details.email}
                          onChange={(v) => setDetails({ ...details, email: v })}
                          required
                          invalid={touched && !emailOk}
                          autoComplete="email"
                        />
                        <Input
                          label="Phone number"
                          type="tel"
                          value={details.phone}
                          onChange={(v) => setDetails({ ...details, phone: v })}
                          autoComplete="tel"
                        />
                        <Input
                          label="Postcode"
                          value={details.postcode}
                          onChange={(v) => setDetails({ ...details, postcode: v })}
                          required
                          invalid={touched && !postcodeOk}
                          error="Enter a valid UK postcode"
                          autoComplete="postal-code"
                          placeholder="B1 1AA"
                        />
                        <Input
                          label="Preferred date"
                          type="date"
                          value={details.date}
                          onChange={(v) => setDetails({ ...details, date: v })}
                          className="sm:col-span-2"
                        />
                        <div className="sm:col-span-2">
                          <label className="block">
                            <span className="mb-1 block text-[0.625rem] uppercase tracking-[0.2em] text-muted">
                              Anything we should know?
                            </span>
                            <textarea
                              rows={3}
                              value={details.notes}
                              onChange={(e) =>
                                setDetails({ ...details, notes: e.target.value })
                              }
                              placeholder="Parking, pets, access, problem areas…"
                              className="w-full resize-none border-0 border-b border-line bg-transparent px-0 py-3 text-[0.9375rem] font-light text-fg placeholder:text-muted focus:border-accent focus:outline-none"
                            />
                          </label>
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="btn mt-10 w-full"
                      >
                        Send my quote request
                        <ArrowRight className="h-[18px] w-[18px]" />
                      </button>
                      <p className="mt-4 text-center text-[0.75rem] font-light text-muted">
                        No obligation. We reply within two working hours.
                      </p>
                    </Field>
                  </form>
                )}

                {current.key === 'details' && submitted && (
                  <div className="border border-accent/40 px-8 py-12 text-center">
                    <span className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-accent text-accent">
                      <CalendarCheck className="h-7 w-7" strokeWidth={2.2} />
                    </span>
                    <h3 className="mt-7 text-2xl">
                      Thanks, {details.name.split(' ')[0] || 'there'} — that is on its way.
                    </h3>
                    <p className="mx-auto mt-5 max-w-md text-[0.9375rem] font-light leading-relaxed text-muted">
                      We have your {svc.short.toLowerCase()} enquiry for{' '}
                      <strong className="text-fg-pure">
                        {details.postcode.toUpperCase()}
                      </strong>
                      . One of the team will confirm your slot and the final price
                      within two working hours.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setDetails(EMPTY_DETAILS);
                        setStep(0);
                      }}
                      className="btn-ghost mt-9"
                    >
                      Start another quote
                    </button>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Nav buttons */}
          {!submitted && (
            <div className="mt-10 flex items-center justify-between gap-4 border-t border-line pt-7">
              <button
                type="button"
                onClick={() => go(-1)}
                disabled={clampedStep === 0}
                className="inline-flex items-center gap-2 text-[0.6875rem] uppercase tracking-[0.2em] text-muted transition-colors enabled:hover:text-accent disabled:opacity-30"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </button>
              <span className="text-[0.6875rem] uppercase tracking-[0.18em] text-muted">
                Step {clampedStep + 1} of {steps.length}
              </span>
              {!isLast ? (
                <button
                  type="button"
                  onClick={() => go(1)}
                  className="btn-ghost"
                >
                  Continue
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <span className="w-[88px]" aria-hidden />
              )}
            </div>
          )}
        </div>

        {/* ============ Live quote panel ============ */}
        <aside className="min-w-0 lg:sticky lg:top-24 lg:self-start">
          <div className="border border-line bg-card">
            <div className="border-b border-line px-8 py-6">
              <p className="eyebrow">Your estimate</p>
              <p className="mt-3 text-[0.9375rem] font-light text-fg-pure">
                {svc.name}
              </p>
            </div>

            <div className="px-7 py-7">
              {quote.requiresSurvey ? (
                <>
                  <p className="text-[1.75rem] font-extralight text-fg-pure">
                    Let&apos;s talk
                  </p>
                  <p className="mt-5 text-[0.875rem] font-light leading-relaxed text-muted">
                    {quote.surveyReason}
                  </p>
                </>
              ) : (
                <>
                  <div className="flex items-end gap-2">
                    <span className="text-[3rem] font-extralight leading-none text-fg-pure">
                      £{quote.total}
                      {quote.totalMax && quote.totalMax !== quote.total && (
                        <span className="text-muted">–{quote.totalMax}</span>
                      )}
                    </span>
                    <span className="pb-2 text-[0.6875rem] uppercase tracking-[0.16em] text-muted">
                      {quote.unit}
                    </span>
                  </div>
                  {quote.secondary && (
                    <p className="mt-4 text-[0.8125rem] font-light text-accent">
                      {quote.secondary}
                    </p>
                  )}

                  <dl className="mt-8 space-y-3 border-t border-line pt-6">
                    {quote.lines.map((l) => (
                      <div
                        key={l.label}
                        className="flex items-baseline justify-between gap-4 text-sm"
                      >
                        <dt className="text-[0.875rem] font-light text-muted">{l.label}</dt>
                        <dd className="shrink-0 text-[0.875rem] font-light text-fg-pure">
                          {l.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </>
              )}

              <ul className="mt-8 space-y-2.5 border-t border-line pt-6">
                {[
                  'Eco-friendly products included',
                  'DBS-checked, insured cleaners',
                  'No obligation — cancel any time',
                ].map((t) => (
                  <li key={t} className="flex items-center gap-3 text-[0.8125rem] font-light text-muted">
                    <span aria-hidden className="h-px w-3 shrink-0 bg-accent" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-line px-8 py-5">
              <p className="text-[0.75rem] font-light leading-relaxed text-muted">
                <PhoneCall className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                An estimate based on our published rates. We confirm the final
                price once we know the size and condition of the property.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </Section>
  );
}

/* ---------------------------------------------------------------- *
 * Small building blocks
 * ---------------------------------------------------------------- */

function Field({
  legend,
  hint,
  children,
}: {
  legend: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <fieldset>
      <legend className="text-[1.375rem] font-light text-fg-pure">
        {legend}
      </legend>
      {hint && <p className="mt-3 text-[0.875rem] font-light text-muted">{hint}</p>}
      <div className="mt-5">{children}</div>
    </fieldset>
  );
}

function Choice({
  selected,
  onClick,
  title,
  sub,
  icon,
}: {
  selected: boolean;
  onClick: () => void;
  title: string;
  sub?: string;
  icon?: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`flex items-center gap-4 border p-5 text-left transition-all duration-300 ${
        selected
          ? 'border-accent bg-accent/[0.07]'
          : 'border-line hover:border-accent/50'
      }`}
    >
      {icon && (
        <span
          className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${
            selected ? 'text-accent' : 'text-muted'
          }`}
        >
          {icon}
        </span>
      )}
      <span className="min-w-0 flex-1">
        <span className="block text-[0.9375rem] font-light text-fg-pure">
          {title}
        </span>
        {sub && <span className="mt-1.5 block text-[0.8125rem] font-light text-muted">{sub}</span>}
      </span>
      <span
        className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border transition-colors ${
          selected ? 'border-accent text-accent' : 'border-line'
        }`}
      >
        {selected && <Check className="h-3 w-3" strokeWidth={4} />}
      </span>
    </button>
  );
}

function Stepper({
  label,
  value,
  min,
  max,
  suffix,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  suffix: string;
  onChange: (n: number) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 border border-line p-5">
      <div>
        <p className="text-[0.9375rem] font-light text-fg-pure">{label}</p>
        <p className="mt-1.5 text-[0.8125rem] font-light text-muted">
          {value} {suffix}
        </p>
      </div>
      <div className="flex items-center gap-1.5">
        <StepBtn
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          label={`Decrease ${label}`}
        >
          <Minus className="h-4 w-4" strokeWidth={2.6} />
        </StepBtn>
        <span className="w-9 text-center text-lg font-extralight text-accent">
          {value}
        </span>
        <StepBtn
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          label={`Increase ${label}`}
        >
          <Plus className="h-4 w-4" strokeWidth={2.6} />
        </StepBtn>
      </div>
    </div>
  );
}

function StepBtn({
  onClick,
  disabled,
  label,
  children,
}: {
  onClick: () => void;
  disabled: boolean;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="grid h-9 w-9 place-items-center border border-line text-fg/70 transition-colors enabled:hover:border-accent enabled:hover:text-accent disabled:opacity-30"
    >
      {children}
    </button>
  );
}

function Input({
  label,
  value,
  onChange,
  type = 'text',
  required,
  invalid,
  error,
  className = '',
  ...rest
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
  invalid?: boolean;
  error?: string;
  className?: string;
  autoComplete?: string;
  placeholder?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1 block text-[0.625rem] uppercase tracking-[0.2em] text-muted">
        {label}
        {required && <span className="ml-1 text-accent">*</span>}
      </span>
      <input
        type={type}
        value={value}
        required={required}
        aria-invalid={invalid || undefined}
        onChange={(e) => onChange(e.target.value)}
        className={`w-full border-0 border-b bg-transparent px-0 py-3 text-[0.9375rem] font-light text-fg placeholder:text-muted focus:outline-none ${
          invalid ? 'border-red-400' : 'border-line focus:border-accent'
        }`}
        {...rest}
      />
      {invalid && (
        <span className="mt-2 block text-[0.75rem] font-light text-red-400">
          {error ?? `Please enter your ${label.toLowerCase()}`}
        </span>
      )}
    </label>
  );
}

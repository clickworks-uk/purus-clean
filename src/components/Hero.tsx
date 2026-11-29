import { ShieldCheck, Star, ArrowRight, Leaf, BadgeCheck } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { CONTACT } from '../lib/content';

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1400&q=78';

export default function Hero() {
  const reduce = useReducedMotion();
  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 sm:pt-32 lg:pt-40 lg:pb-24">
      {/* Soft tinted wash behind the hero */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(85%_60%_at_15%_0%,#ecfeff_0%,transparent_60%),radial-gradient(70%_50%_at_100%_10%,#f0fdfa_0%,transparent_55%)]"
      />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        {/* ---------------- Left column ---------------- */}
        <div>
          <motion.div
            {...rise(0)}
            className="inline-flex items-center gap-2 rounded-full border border-accent-tint bg-accent-soft py-1.5 pl-2 pr-4"
          >
            <span className="grid h-5 w-5 place-items-center rounded-full bg-accent text-white">
              <ShieldCheck className="h-3 w-3" strokeWidth={3} />
            </span>
            <span className="text-[0.6875rem] font-bold uppercase tracking-[0.13em] text-accent-dark">
              DBS-Checked &amp; Fully Insured · Serving the {CONTACT.areaShort}
            </span>
          </motion.div>

          <motion.h1
            {...rise(0.08)}
            className="mt-6 text-[2.6rem] font-extrabold leading-[1.03] text-ink sm:text-6xl lg:text-[4.1rem]"
          >
            Spotless spaces,
            <br />
            <span className="text-accent">zero hassle.</span>
          </motion.h1>

          <motion.p
            {...rise(0.16)}
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted"
          >
            High-quality, reliable and affordable cleaning for homes, businesses
            and rental properties across the West Midlands. Published rates,
            vetted cleaners, eco-friendly products — and a price on screen
            before you ever pick up the phone.
          </motion.p>

          <motion.div {...rise(0.24)} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#quote"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-4 text-[0.9375rem] font-semibold text-white shadow-lg shadow-accent/25 transition-all duration-300 hover:bg-accent-dark hover:shadow-xl hover:shadow-accent/30"
            >
              Book a Clean
              <ArrowRight className="h-[18px] w-[18px] transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-line bg-white px-7 py-4 text-[0.9375rem] font-semibold text-ink transition-all duration-300 hover:border-ink/20 hover:shadow-md"
            >
              View Services
            </a>
          </motion.div>

          {/* Social proof */}
          <motion.div
            {...rise(0.32)}
            className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex" aria-hidden>
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-[18px] w-[18px] fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
              <p className="text-sm text-muted">
                <span className="font-bold text-ink">4.9/5</span> from 200+ local
                cleans
              </p>
            </div>
            <div className="hidden h-5 w-px bg-line sm:block" />
            <div className="flex items-center gap-2 text-sm text-muted">
              <Leaf className="h-4 w-4 text-accent" />
              Eco-friendly products as standard
            </div>
          </motion.div>
        </div>

        {/* ---------------- Right column ---------------- */}
        <motion.div
          initial={reduce ? undefined : { opacity: 0, scale: 0.96 }}
          animate={reduce ? undefined : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-3xl border border-line bg-white shadow-2xl shadow-ink/10">
            <img
              src={HERO_IMAGE}
              alt="A bright, freshly cleaned open-plan living room with natural light"
              width={1400}
              height={1050}
              className="h-[380px] w-full object-cover sm:h-[460px] lg:h-[540px]"
              loading="eager"
              fetchPriority="high"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent"
            />

            {/* Floating glass status badge */}
            <div className="absolute inset-x-4 bottom-4 sm:inset-x-5 sm:bottom-5">
              <div className="flex items-center gap-3 rounded-2xl border border-white/50 bg-white/75 px-4 py-3 shadow-lg backdrop-blur-xl">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-accent text-white">
                  <BadgeCheck className="h-[18px] w-[18px]" strokeWidth={2.4} />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-[0.8125rem] font-bold leading-tight text-ink">
                    Eco-Friendly Products
                  </p>
                  <p className="truncate text-xs text-muted">
                    100% satisfaction guarantee
                  </p>
                </div>
                <span className="ml-auto hidden shrink-0 items-center gap-1.5 rounded-full bg-accent-soft px-2.5 py-1 text-[0.625rem] font-bold uppercase tracking-wider text-accent-dark sm:inline-flex">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  Available
                </span>
              </div>
            </div>
          </div>

          {/* Price chip */}
          <div className="absolute -left-3 -top-4 hidden rounded-2xl border border-line bg-white px-4 py-3 shadow-xl sm:block lg:-left-6">
            <p className="eyebrow text-subtle">From</p>
            <p className="font-display text-2xl font-extrabold leading-none text-ink">
              £20<span className="text-sm font-semibold text-muted">/hr</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

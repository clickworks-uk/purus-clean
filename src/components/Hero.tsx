import { motion, useReducedMotion } from 'framer-motion';

const HERO =
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=80';

export default function Hero() {
  const reduce = useReducedMotion();
  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 26 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="top"
      className="relative flex h-screen min-h-[620px] w-full items-center justify-center overflow-hidden"
    >
      <img
        src={HERO}
        alt="A pristine, light-filled living space"
        className="absolute inset-0 h-full w-full object-cover"
        loading="eager"
        fetchPriority="high"
      />
      {/* Grade: even wash, top/bottom falloff, plus a focused scrim
          behind the copy so light type stays legible on a bright photo. */}
      <div aria-hidden className="absolute inset-0 bg-ink/55" />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-ink/55"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(62%_55%_at_50%_50%,rgba(9,9,11,0.88)_0%,rgba(9,9,11,0.72)_52%,transparent_88%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-4xl px-6 text-center sm:px-10">
        <motion.p {...rise(0.1)} className="eyebrow">
          Professional cleaning · West Midlands
        </motion.p>

        <motion.h1
          {...rise(0.22)}
          className="mt-8 text-[2.75rem] sm:text-6xl lg:text-[4.5rem]"
        >
          Spotless spaces,
          <br />
          effortlessly maintained.
        </motion.h1>

        <motion.p
          {...rise(0.34)}
          className="mx-auto mt-8 max-w-xl text-[0.9375rem] font-light leading-relaxed text-fg/85 sm:text-base"
        >
          High-quality, reliable and affordable cleaning for homes, businesses
          and rental properties across the West Midlands.
        </motion.p>

        <motion.div {...rise(0.46)} className="mt-11 flex flex-wrap justify-center gap-4">
          <a href="#quote" className="btn">
            Get a Quote
          </a>
          <a href="#services" className="btn-ghost">
            View Services
          </a>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={reduce ? undefined : { opacity: 0 }}
        animate={reduce ? undefined : { opacity: 1 }}
        transition={{ duration: 1, delay: 1.1 }}
        className="absolute bottom-10 left-1/2 z-10 -translate-x-1/2"
      >
        <span className="text-[0.625rem] font-normal uppercase tracking-[0.3em] text-fg/40">
          Scroll
        </span>
      </motion.div>
    </section>
  );
}

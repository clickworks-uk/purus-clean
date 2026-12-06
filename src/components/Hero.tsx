import { motion, useReducedMotion } from 'framer-motion';
import { EASE, SPEED } from '../lib/motion';
import { srcSet } from '../lib/content';
import { Link } from 'react-router-dom';

const HERO =
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2200&q=80';

export default function Hero() {
  const reduce = useReducedMotion();
  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.95 * SPEED, delay: delay * SPEED, ease: EASE },
        };

  return (
    <section
      id="top"
      className="relative flex min-h-[92vh] w-full items-center justify-center overflow-hidden bg-ink px-6 pb-24 pt-36 sm:px-10"
    >
      <img
        src={HERO}
        srcSet={srcSet(HERO)}
        sizes="100vw"
        alt="A bright, freshly cleaned living space"
        className="absolute inset-0 h-full w-full object-cover"
        loading="eager"
        fetchPriority="high"
      />
      {/* Light grade — the photograph should read clearly. A soft centre
          scrim keeps the copy legible without dimming the whole frame. */}
      <div aria-hidden className="absolute inset-0 bg-ink/28" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-ink/35" />
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(52%_46%_at_50%_52%,rgba(9,9,11,0.72)_0%,rgba(9,9,11,0.42)_55%,transparent_85%)]"
      />

      <div className="relative z-10 mx-auto w-full max-w-3xl text-center">
        <motion.h1
          {...rise(0.05)}
          className="text-[2.25rem] leading-[1.12] drop-shadow-[0_2px_18px_rgba(0,0,0,0.6)] sm:text-[3.25rem] lg:text-[3.75rem]"
        >
          Spotless spaces,
          <br />
          Effortlessly Maintained.
        </motion.h1>

        <motion.p
          {...rise(0.18)}
          className="mx-auto mt-8 max-w-xl text-[0.9375rem] font-light leading-relaxed text-fg drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)] sm:text-base"
        >
          We clean homes, businesses and rental properties across the West
          Midlands.
        </motion.p>

        <motion.div {...rise(0.3)} className="mt-11 flex justify-center">
          <Link to="/contact" className="btn">
            Enquire
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

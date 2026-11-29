import { motion, useReducedMotion } from 'framer-motion';

/**
 * Solid black, centred, no photograph — the imagery starts below, in the
 * service tiles. Keeping the hero quiet makes the first tiles land harder.
 */
export default function Hero() {
  const reduce = useReducedMotion();
  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="top"
      className="flex min-h-[78vh] w-full items-center justify-center bg-ink px-6 pb-24 pt-40 sm:px-10 lg:min-h-[86vh] lg:pb-32 lg:pt-44"
    >
      <div className="mx-auto w-full max-w-3xl text-center">
        <motion.h1
          {...rise(0.05)}
          className="text-[2.25rem] leading-[1.12] sm:text-[3.25rem] lg:text-[3.75rem]"
        >
          Spotless spaces,
          <br />
          Effortlessly Maintained.
        </motion.h1>

        <motion.p
          {...rise(0.18)}
          className="mx-auto mt-8 max-w-xl text-[0.9375rem] font-light leading-relaxed text-muted sm:text-base"
        >
          We clean homes, businesses and rental properties across the West
          Midlands. Our rates are published, so you can see what it costs
          before you call.
        </motion.p>

        <motion.div {...rise(0.3)} className="mt-11 flex justify-center">
          <a href="#contact" className="btn">
            Enquire
          </a>
        </motion.div>
      </div>
    </section>
  );
}

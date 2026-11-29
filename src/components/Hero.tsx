import { motion, useReducedMotion } from 'framer-motion';

const HERO =
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2000&q=80';

/**
 * The brand kit forbids placing the logo or copy on a busy photo without a
 * solid panel, and photography is black and white. So the image runs
 * full-bleed in greyscale and every word sits inside a solid black block.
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
    <section id="top" className="relative w-full overflow-hidden bg-ink">
      <img
        src={HERO}
        alt="A clean, light-filled living space"
        className="photo-bw absolute inset-0 h-full w-full object-cover"
        loading="eager"
        fetchPriority="high"
      />

      <div className="relative mx-auto flex min-h-screen w-full max-w-[1400px] items-center px-6 pb-20 pt-32 sm:px-10">
        <motion.div
          {...rise(0.05)}
          className="w-full max-w-2xl bg-ink px-8 py-12 sm:px-12 sm:py-14"
        >
          <p className="eyebrow">Professional cleaning · West Midlands</p>

          <h1 className="mt-7 text-[2.25rem] sm:text-[3rem] lg:text-[3.5rem]">
            Spotless spaces, effortlessly maintained.
          </h1>

          <p className="body-copy mt-7 max-w-lg">
            We clean homes, businesses and rental properties across the West
            Midlands. Our rates are published, so you can see what it costs
            before you call.
          </p>

          <span aria-hidden className="mt-9 block h-px w-14 bg-white/22" />

          <div className="mt-9 flex flex-wrap gap-4">
            <a href="#quote" className="btn btn-on-ink">
              Get a quote
            </a>
            <a href="#services" className="btn btn-ghost-ink">
              View services
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

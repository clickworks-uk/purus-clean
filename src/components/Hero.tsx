import { motion, useReducedMotion } from 'framer-motion';

const HERO =
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2200&q=80';

/* Narrow supporting frames that fill the dead black either side of the
   centred copy on wide screens. */
const SIDE = [
  {
    src: 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=700&q=75',
    alt: '',
    className: 'left-6 top-[22%] h-44 w-32 xl:left-12 xl:h-56 xl:w-40',
  },
  {
    src: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=700&q=75',
    alt: '',
    className: 'left-10 bottom-[12%] h-36 w-28 xl:left-20 xl:h-44 xl:w-36',
  },
  {
    src: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=700&q=75',
    alt: '',
    className: 'right-6 top-[18%] h-36 w-28 xl:right-12 xl:h-44 xl:w-36',
  },
  {
    src: 'https://images.unsplash.com/photo-1604328698692-f76ea9498e76?auto=format&fit=crop&w=700&q=75',
    alt: '',
    className: 'right-10 bottom-[16%] h-44 w-32 xl:right-20 xl:h-56 xl:w-40',
  },
];

export default function Hero() {
  const reduce = useReducedMotion();
  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.95, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="top"
      className="relative flex min-h-[92vh] w-full items-center justify-center overflow-hidden bg-ink px-6 pb-24 pt-36 sm:px-10"
    >
      {/* Full-bleed photograph */}
      <img
        src={HERO}
        alt="A bright, freshly cleaned living space"
        className="absolute inset-0 h-full w-full object-cover"
        loading="eager"
        fetchPriority="high"
      />
      <div aria-hidden className="absolute inset-0 bg-ink/48" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-ink/55" />
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(58%_52%_at_50%_50%,rgba(9,9,11,0.88)_0%,rgba(9,9,11,0.7)_52%,transparent_86%)]"
      />

      {/* Side frames — decorative, hidden below lg where there is no room */}
      {SIDE.map((s, i) => (
        <motion.div
          key={s.src}
          aria-hidden
          initial={reduce ? undefined : { opacity: 0, y: 24 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.45 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
          className={`absolute hidden overflow-hidden border border-white/12 lg:block ${s.className}`}
        >
          <img src={s.src} alt="" className="h-full w-full object-cover" loading="lazy" />
          <span className="absolute inset-0 bg-ink/25" />
        </motion.div>
      ))}

      <div className="relative z-10 mx-auto w-full max-w-3xl text-center">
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
          className="mx-auto mt-8 max-w-xl text-[0.9375rem] font-light leading-relaxed text-fg/85 sm:text-base"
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

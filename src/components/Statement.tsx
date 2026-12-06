import Reveal from './Reveal';
import { STRIP, srcSet } from '../lib/content';

/**
 * The quote sat on a large empty black field. A full-bleed filmstrip under
 * it fills that space with work rather than more words.
 */
export default function Statement() {
  return (
    <section className="bg-ink pt-24 lg:pt-28">
      <Reveal className="mx-auto max-w-3xl px-6 text-center sm:px-10">
        <h2 className="text-[1.75rem] leading-[1.25] sm:text-[2.375rem] lg:text-[2.75rem]">
          A clean space isn&apos;t something you notice&hellip; it&apos;s
          something you feel.
        </h2>
        <p className="mx-auto mt-8 max-w-xl text-[0.9375rem] font-light leading-relaxed text-muted sm:text-base">
          One checklist, one standard, across Birmingham, Solihull,
          Wolverhampton and the wider West Midlands.
        </p>
      </Reveal>

      <Reveal delay={0.1} className="mt-16 lg:mt-20">
        <div className="grid grid-cols-3">
          {STRIP.map((s) => (
            <div key={s.src} className="group relative overflow-hidden">
              <img
                src={s.src}
                srcSet={srcSet(s.src)}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                alt={s.alt}
                className="tile-img h-44 w-full object-cover sm:h-64 lg:h-80"
                loading="lazy"
              />
              <span aria-hidden className="absolute inset-0 bg-ink/30 transition-colors duration-700 group-hover:bg-ink/10" />
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

import { GALLERY, srcSet } from '../lib/content';
import Reveal from './Reveal';

/**
 * A purely visual band. No body copy — it exists to break up the page and
 * show the work rather than describe it.
 */
export default function Gallery() {
  return (
    <section id="work" className="scroll-mt-20 border-y border-white/8 bg-white/[0.03] py-20 lg:py-28">
      <div className="mx-auto w-full max-w-[1400px] px-6 sm:px-10">
        <Reveal className="text-center">
          <p className="eyebrow">Our work</p>
          <h2 className="mt-5 text-[1.875rem] sm:text-[2.375rem]">
            Finished spaces
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {GALLERY.map((g, i) => (
            <Reveal
              key={g.src}
              delay={i * 0.05}
              /* Two tiles run tall so the grid is not a flat strip. */
              className={i === 0 || i === 3 ? 'lg:row-span-2' : ''}
            >
              <div className="group relative h-full overflow-hidden">
                <img
                  src={g.src}
                  srcSet={srcSet(g.src)}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  alt={g.alt}
                  className={`tile-img w-full object-cover ${
                    i === 0 || i === 3 ? 'h-56 lg:h-full lg:min-h-[28rem]' : 'h-56 lg:h-56'
                  }`}
                  loading="lazy"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-ink/10 transition-colors duration-700 group-hover:bg-transparent"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

import { ArrowUpRight } from 'lucide-react';
import { SERVICE_TILES, srcSet } from '../lib/content';
import { Section, SectionHeader } from './Section';
import Reveal from './Reveal';

interface Props {
  /** Hide the section header when the page already has a masthead. */
  headless?: boolean;
}

/** Image-led bento grid — the services read as pictures, not paragraphs. */
export default function ServiceTiles({ headless = false }: Props) {
  return (
    <Section id="services" width="wide">
      {!headless && (
        <SectionHeader
          eyebrow="What we do"
          title="Five services, one standard"
          lede="Tell us which one you need and we will come back with a price."
        />
      )}

      <div className={`grid gap-4 ${headless ? '' : 'mt-14'} sm:grid-cols-2 lg:grid-cols-6`}>
        {SERVICE_TILES.map((s, i) => (
          <Reveal
            key={s.id}
            delay={i * 0.06}
            className={s.wide ? 'lg:col-span-3' : 'lg:col-span-2'}
          >
            <a
              href="/contact"
              aria-label={`${s.title} — enquire`}
              className="group relative block h-full w-full overflow-hidden text-left"
            >
              <div className={`relative ${s.wide ? 'h-72 sm:h-80' : 'h-64 sm:h-72'}`}>
                <img
                  src={s.image}
                  srcSet={srcSet(s.image)}
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  alt=""
                  className="tile-img h-full w-full object-cover"
                  loading="lazy"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 via-45% to-ink/10"
                />
              </div>

              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-light">{s.title}</h3>
                    <p className="mt-1.5 text-[0.875rem] font-light text-fg/70">
                      {s.line}
                    </p>
                  </div>
                  <span className="mb-1 grid h-10 w-10 shrink-0 place-items-center border border-white/25 transition-colors duration-700 group-hover:border-accent group-hover:bg-accent group-hover:text-ink">
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                  </span>
                </div>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

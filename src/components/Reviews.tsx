import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Star } from 'lucide-react';
import { GOOGLE_REVIEWS } from '../lib/content';
import Reveal from './Reveal';

/** Google's "G", inline — lucide no longer ships brand marks. */
function GoogleMark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5a5.6 5.6 0 0 1-2.4 3.7v3h3.9c2.3-2.1 3.5-5.2 3.5-8.9Z" />
      <path fill="#34A853" d="M12 24c3.2 0 5.9-1.1 7.9-2.9l-3.9-3c-1 .7-2.3 1.1-4 1.1-3.1 0-5.7-2.1-6.6-4.9H1.4v3.1A12 12 0 0 0 12 24Z" />
      <path fill="#FBBC05" d="M5.4 14.3a7.2 7.2 0 0 1 0-4.6V6.6H1.4a12 12 0 0 0 0 10.8l4-3.1Z" />
      <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.4 6.6l4 3.1C6.3 6.9 8.9 4.8 12 4.8Z" />
    </svg>
  );
}

interface Props {
  /** Hide the heading block when the page already has a masthead. */
  headless?: boolean;
}

export default function Reviews({ headless = false }: Props) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const scrollTo = useCallback((i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[i] as HTMLElement | undefined;
    if (card) track.scrollTo({ left: card.offsetLeft, behavior: 'smooth' });
  }, []);

  /* Keep the dots in step with manual swiping. */
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const children = Array.from(track.children) as HTMLElement[];
        const nearest = children.reduce(
          (best, el, i) =>
            Math.abs(el.offsetLeft - track.scrollLeft) <
            Math.abs(children[best].offsetLeft - track.scrollLeft)
              ? i
              : best,
          0,
        );
        setIndex(nearest);
      });
    };
    track.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      track.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const go = (dir: -1 | 1) => {
    const next = Math.min(
      GOOGLE_REVIEWS.length - 1,
      Math.max(0, index + dir),
    );
    setIndex(next);
    scrollTo(next);
  };

  return (
    <section
      id="reviews"
      className="scroll-mt-20 border-y border-white/8 bg-white/[0.03] py-20 lg:py-28"
    >
      <div className="mx-auto w-full max-w-[1400px] px-6 sm:px-10">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            {!headless && <p className="eyebrow">Reviews</p>}
            <h2 className={`flex items-center gap-3 text-[1.75rem] sm:text-[2.25rem] ${headless ? '' : 'mt-5'}`}>
              <GoogleMark className="h-7 w-7 shrink-0" />
              {headless ? 'Google reviews' : 'What our customers say'}
            </h2>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => go(-1)}
              disabled={index === 0}
              aria-label="Previous review"
              className="grid h-11 w-11 place-items-center border border-white/22 transition-colors enabled:hover:border-accent enabled:hover:text-accent disabled:opacity-30"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              disabled={index >= GOOGLE_REVIEWS.length - 1}
              aria-label="Next review"
              className="grid h-11 w-11 place-items-center border border-white/22 transition-colors enabled:hover:border-accent enabled:hover:text-accent disabled:opacity-30"
            >
              <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
            </button>
          </div>
        </Reveal>

        <div
          ref={trackRef}
          className="mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {GOOGLE_REVIEWS.map((r, i) => (
            <figure
              key={i}
              className="flex w-[85%] shrink-0 snap-start flex-col border border-line bg-ink p-8 sm:w-[60%] lg:w-[31.5%]"
            >
              <div className="flex items-center gap-1" aria-label={`${r.stars} out of 5`}>
                {Array.from({ length: r.stars }).map((_, s) => (
                  <Star key={s} className="h-4 w-4 fill-accent text-accent" />
                ))}
              </div>
              <blockquote className="mt-6 flex-1 text-[0.9375rem] font-light leading-relaxed text-fg/85">
                “{r.quote}”
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-3 border-t border-line pt-6">
                <GoogleMark className="h-5 w-5 shrink-0" />
                <span>
                  <span className="block text-[0.875rem] text-fg-pure">{r.name}</span>
                  <span className="block text-[0.75rem] font-light text-muted">{r.meta}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-6 flex justify-center gap-2">
          {GOOGLE_REVIEWS.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => {
                setIndex(i);
                scrollTo(i);
              }}
              aria-label={`Go to review ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-700 ${
                i === index ? 'w-7 bg-accent' : 'w-1.5 bg-white/25 hover:bg-white/50'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

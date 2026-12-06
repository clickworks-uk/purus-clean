import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { SOCIAL_POSTS, srcSet } from '../lib/content';
import Reveal from './Reveal';

/* lucide no longer ships brand marks, so these are inline. */
const GLYPH: Record<string, string> = {
  instagram:
    'M12 2.2c3.2 0 3.6 0 4.9.07 1.2.05 1.8.25 2.2.42.56.22.96.48 1.38.9.42.42.68.82.9 1.38.17.4.37 1 .42 2.2.06 1.3.07 1.7.07 4.9s0 3.6-.07 4.9c-.05 1.2-.25 1.8-.42 2.2a3.7 3.7 0 0 1-.9 1.38c-.42.42-.82.68-1.38.9-.4.17-1 .37-2.2.42-1.3.06-1.7.07-4.9.07s-3.6 0-4.9-.07c-1.2-.05-1.8-.25-2.2-.42a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.17-.4-.37-1-.42-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.07-4.9c.05-1.2.25-1.8.42-2.2.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.4-.17 1-.37 2.2-.42C8.4 2.2 8.8 2.2 12 2.2Zm0 3.08a6.72 6.72 0 1 0 0 13.44 6.72 6.72 0 0 0 0-13.44Zm0 11.08a4.36 4.36 0 1 1 0-8.72 4.36 4.36 0 0 1 0 8.72Zm8.56-11.35a1.57 1.57 0 1 1-3.14 0 1.57 1.57 0 0 1 3.14 0Z',
  facebook:
    'M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.45 2.89h-2.33v6.99A10 10 0 0 0 22 12Z',
  tiktok:
    'M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.1v12.4a2.59 2.59 0 0 1-2.59 2.5 2.59 2.59 0 1 1 .77-5.06v-3.2a5.7 5.7 0 0 0-.77-.05A5.72 5.72 0 1 0 15.57 15.4V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3a4.3 4.3 0 0 1-3.27-1.48Z',
};

interface Props {
  /** Hide the heading block when the page already has a masthead. */
  headless?: boolean;
}

export default function SocialFeed({ headless = false }: Props) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const scrollTo = useCallback((i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[i] as HTMLElement | undefined;
    if (card) track.scrollTo({ left: card.offsetLeft, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const kids = Array.from(track.children) as HTMLElement[];
        const nearest = kids.reduce(
          (best, el, i) =>
            Math.abs(el.offsetLeft - track.scrollLeft) <
            Math.abs(kids[best].offsetLeft - track.scrollLeft)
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
    const next = Math.min(SOCIAL_POSTS.length - 1, Math.max(0, index + dir));
    setIndex(next);
    scrollTo(next);
  };

  return (
    <section id="social" className="scroll-mt-20 bg-ink py-20 lg:py-28">
      <div className="mx-auto w-full max-w-[1400px] px-6 sm:px-10">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            {!headless && <p className="eyebrow">Follow us</p>}
            <h2 className={`text-[1.75rem] sm:text-[2.25rem] ${headless ? '' : 'mt-5'}`}>
              From our feed
            </h2>
          </div>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => go(-1)}
              disabled={index === 0}
              aria-label="Previous post"
              className="grid h-11 w-11 place-items-center border border-white/22 transition-colors enabled:hover:border-accent enabled:hover:text-accent disabled:opacity-30"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              disabled={index >= SOCIAL_POSTS.length - 1}
              aria-label="Next post"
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
          {SOCIAL_POSTS.map((post, i) => (
            <figure
              key={i}
              className="group w-[78%] shrink-0 snap-start sm:w-[46%] lg:w-[23.5%]"
            >
              <div className="relative overflow-hidden">
                <img
                  src={post.src}
                  srcSet={srcSet(post.src)}
                  sizes="(min-width: 1024px) 24vw, (min-width: 640px) 46vw, 78vw"
                  alt=""
                  className="tile-img h-64 w-full object-cover lg:h-72"
                  loading="lazy"
                />
                <span className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-ink/70 text-fg backdrop-blur-sm">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
                    <path d={GLYPH[post.platform]} />
                  </svg>
                </span>
              </div>
              <figcaption className="mt-4 text-[0.875rem] font-light text-muted">
                {post.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-6 flex justify-center">
          {SOCIAL_POSTS.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => {
                setIndex(i);
                scrollTo(i);
              }}
              aria-label={`Go to post ${i + 1}`}
              className="group flex h-6 items-center justify-center px-[9px]"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-700 ${
                  i === index ? 'w-7 bg-accent' : 'w-1.5 bg-white/25 group-hover:bg-white/50'
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

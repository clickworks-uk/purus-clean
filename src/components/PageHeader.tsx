import Reveal from './Reveal';
import { srcSet } from '../lib/content';

interface Props {
  eyebrow: string;
  title: string;
  lede?: string;
  image?: string;
  alt?: string;
}

/** Shared masthead for the inner pages. */
export default function PageHeader({ eyebrow, title, lede, image, alt = '' }: Props) {
  return (
    <section className="relative flex min-h-[58vh] w-full items-center overflow-hidden bg-ink px-6 pb-20 pt-36 sm:px-10 lg:min-h-[62vh]">
      {image && (
        <>
          <img
            src={image}
            srcSet={srcSet(image)}
            sizes="100vw"
            alt={alt}
            className="absolute inset-0 h-full w-full object-cover"
            loading="eager"
          />
          <div aria-hidden className="absolute inset-0 bg-ink/35" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/40" />
        </>
      )}

      <div className="relative z-10 mx-auto w-full max-w-[1400px]">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">{eyebrow}</p>
          <h1 className="mt-5 text-[2.25rem] leading-[1.1] sm:text-[3rem] lg:text-[3.5rem]">
            {title}
          </h1>
          {lede && (
            <p className="mt-6 max-w-xl text-[0.9375rem] font-light leading-relaxed text-fg/85 sm:text-base">
              {lede}
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}

import { Link } from 'react-router-dom';
import Reveal from './Reveal';
import { srcSet } from '../lib/content';

interface Props {
  id?: string;
  image: string;
  alt: string;
  eyebrow: string;
  title: string;
  body: string;
  ctaLabel: string;
  ctaHref: string;
  side?: 'left' | 'right';
}

/** Full-bleed photograph with a short overlay. Image does the talking. */
export default function Showcase({
  id,
  image,
  alt,
  eyebrow,
  title,
  body,
  ctaLabel,
  ctaHref,
  side = 'left',
}: Props) {
  return (
    <section id={id} className="relative w-full overflow-hidden">
      <img
        src={image}
        srcSet={srcSet(image)}
        sizes="(min-width: 1024px) 50vw, 100vw"
        alt={alt}
        className="absolute inset-0 h-full w-full object-cover"
        loading="lazy"
      />
      <div aria-hidden className="absolute inset-0 bg-ink/25" />
      <div
        aria-hidden
        className={`absolute inset-0 ${
          side === 'right'
            ? 'bg-gradient-to-l from-ink via-ink/72 to-transparent'
            : 'bg-gradient-to-r from-ink via-ink/72 to-transparent'
        }`}
      />

      <div
        className={`relative mx-auto flex min-h-[72vh] w-full max-w-[1400px] items-center px-6 py-24 sm:px-10 ${
          side === 'right' ? 'justify-end' : ''
        }`}
      >
        <Reveal className="max-w-md">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="mt-5 text-[1.875rem] sm:text-[2.5rem] lg:text-[2.875rem]">
            {title}
          </h2>
          <p className="mt-5 text-[0.9375rem] font-light leading-relaxed text-fg/80">
            {body}
          </p>
          <Link to={ctaHref} className="btn-ghost mt-8">
            {ctaLabel}
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

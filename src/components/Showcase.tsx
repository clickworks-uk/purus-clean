import Reveal from './Reveal';

interface Props {
  id?: string;
  image: string;
  alt: string;
  eyebrow: string;
  title: string;
  body: string;
  ctaLabel: string;
  ctaHref: string;
  /** Which side the solid panel sits on. */
  side?: 'left' | 'right';
}

/**
 * Full-bleed greyscale photograph with the copy in a solid black panel —
 * the kit's rule for text over imagery.
 */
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
    <section
      id={id}
      className="relative w-full overflow-hidden bg-ink"
    >
      <img src={image} alt={alt} className="photo-bw absolute inset-0 h-full w-full object-cover" loading="lazy" />

      <div
        className={`relative mx-auto flex min-h-[80vh] w-full max-w-[1400px] items-center px-6 py-24 sm:px-10 ${
          side === 'right' ? 'justify-end' : ''
        }`}
      >
        <Reveal className="w-full max-w-xl bg-ink px-8 py-12 sm:px-12">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="mt-6 text-[1.75rem] sm:text-[2.25rem] lg:text-[2.625rem]">
            {title}
          </h2>
          <p className="body-copy mt-6">{body}</p>
          <a href={ctaHref} className="btn btn-ghost-ink mt-9">
            {ctaLabel}
          </a>
        </Reveal>
      </div>
    </section>
  );
}

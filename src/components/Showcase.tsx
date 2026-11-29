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
  /** Flip the overlay so consecutive sections do not feel identical. */
  align?: 'center' | 'left';
}

/**
 * Full-bleed image band with centred overlay copy — the reference
 * site's signature section at 80vh.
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
  align = 'center',
}: Props) {
  const centred = align === 'center';
  return (
    <section
      id={id}
      className="relative flex h-[80vh] min-h-[520px] w-full items-center overflow-hidden"
    >
      <img src={image} alt={alt} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
      <div aria-hidden className="absolute inset-0 bg-ink/55" />
      <div
        aria-hidden
        className={`absolute inset-0 ${
          centred
            ? 'bg-[radial-gradient(64%_58%_at_50%_50%,rgba(9,9,11,0.88)_0%,rgba(9,9,11,0.7)_52%,transparent_88%)]'
            : 'bg-gradient-to-r from-ink via-ink/80 to-ink/5'
        }`}
      />

      <div
        className={`relative z-10 mx-auto w-full max-w-[1400px] px-6 sm:px-10 ${
          centred ? 'text-center' : ''
        }`}
      >
        <Reveal className={centred ? 'mx-auto max-w-3xl' : 'max-w-xl'}>
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="mt-6 text-[2rem] sm:text-5xl lg:text-[3.5rem]">{title}</h2>
          <p
            className={`mt-7 text-[0.9375rem] font-light leading-relaxed text-fg/85 ${
              centred ? 'mx-auto max-w-2xl' : ''
            }`}
          >
            {body}
          </p>
          <a href={ctaHref} className="btn-ghost mt-10">
            {ctaLabel}
          </a>
        </Reveal>
      </div>
    </section>
  );
}

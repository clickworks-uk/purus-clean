import { REVIEWS, REVIEW_STATS } from '../lib/content';
import { Section, SectionHeader } from './Section';
import Reveal from './Reveal';

export default function Testimonials() {
  return (
    <Section id="testimonials" width="wide" raised>
      <SectionHeader
        eyebrow="Reviews"
        title="What customers across the Midlands say"
        lede="Homes, offices and rental changeovers — the same standard every time."
      />

      <div className="mt-20 grid gap-px bg-line lg:grid-cols-3">
        {REVIEWS.map((r, i) => (
          <Reveal key={r.name} delay={i * 0.08} className="h-full">
            <figure className="flex h-full flex-col bg-ink px-8 py-10">
              <blockquote className="flex-1 text-[1.0625rem] font-light leading-relaxed text-fg/85">
                “{r.quote}”
              </blockquote>
              <figcaption className="mt-9 border-t border-line pt-6">
                <p className="text-[0.8125rem] uppercase tracking-[0.16em] text-fg-pure">
                  {r.name}
                </p>
                <p className="mt-2 text-[0.75rem] font-light text-muted">
                  {r.role} · {r.location}
                </p>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>

      <div className="mt-px grid gap-px bg-line sm:grid-cols-4">
        {REVIEW_STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.06}>
            <div className="bg-ink px-5 py-9 text-center">
              <p className="text-[1.75rem] font-extralight leading-none text-accent">
                {s.value}
              </p>
              <p className="mt-3 text-[0.6875rem] uppercase tracking-[0.18em] text-muted">
                {s.label}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

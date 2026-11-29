import { Star, Quote } from 'lucide-react';
import { REVIEWS, REVIEW_STATS } from '../lib/content';
import { Section, SectionHeader } from './Section';
import Reveal from './Reveal';

export default function Reviews() {
  return (
    <Section id="reviews" width="wide">
      <SectionHeader
        eyebrow="Reviews"
        title="What customers across the West Midlands say"
        lede="Homes, offices and rental changeovers — the same standard every time."
      />

      <div className="mt-14 grid gap-5 lg:grid-cols-3">
        {REVIEWS.map((r, i) => (
          <Reveal key={r.name} delay={i * 0.08}>
            <figure className="flex h-full flex-col rounded-3xl border border-line bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/[0.06]">
              <Quote className="h-7 w-7 text-accent-tint" fill="currentColor" />
              <blockquote className="mt-5 flex-1 text-[0.9375rem] leading-relaxed text-muted">
                “{r.quote}”
              </blockquote>
              <div className="mt-6 flex items-center gap-1 border-t border-line pt-5">
                {Array.from({ length: 5 }).map((_, n) => (
                  <Star key={n} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <figcaption className="mt-3">
                <p className="font-display text-[0.9375rem] font-bold text-ink">
                  {r.name}
                </p>
                <p className="mt-0.5 text-[0.8125rem] text-subtle">
                  {r.role} · {r.location}
                </p>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>

      <Reveal delay={0.1} className="mt-6">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-4">
          {REVIEW_STATS.map((s) => (
            <div key={s.label} className="bg-white px-5 py-7 text-center">
              <p className="font-display text-3xl font-extrabold tracking-tight text-ink">
                {s.value}
              </p>
              <p className="mt-1.5 text-[0.8125rem] text-subtle">{s.label}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}

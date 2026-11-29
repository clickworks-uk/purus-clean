import { COMPARISONS } from '../lib/content';
import { Section, SectionHeader } from './Section';
import Reveal from './Reveal';

export default function About() {
  return (
    <Section id="about" tone="ink" width="wide">
      <SectionHeader
        tone="ink"
        eyebrow="Why Purus Clean"
        title="Reliable, transparent and genuinely eco-friendly"
        lede="Most cleaning complaints come down to three things: the price moved, the cleaner changed, or nobody put it right. We built the business around removing all three."
      />

      <div className="mt-20 border-t border-white/22">
        <div className="hidden sm:grid sm:grid-cols-[0.9fr_1.1fr_1.1fr]">
          <div className="px-6 py-5" />
          <div className="px-6 py-5">
            <p className="text-xs font-medium uppercase tracking-[0.18em]">
              Purus Clean
            </p>
          </div>
          <div className="px-6 py-5">
            <p className="text-xs font-medium uppercase tracking-[0.18em] opacity-50">
              Standard agency
            </p>
          </div>
        </div>

        {COMPARISONS.map((c, i) => (
          <Reveal key={c.point} delay={i * 0.05}>
            <div className="grid border-t border-white/22 sm:grid-cols-[0.9fr_1.1fr_1.1fr]">
              <div className="px-6 pt-6 sm:py-8">
                <p className="text-xs font-medium uppercase tracking-[0.16em]">
                  {c.point}
                </p>
              </div>
              <div className="px-6 py-4 sm:py-8">
                <p className="body-copy text-[0.9375rem]">{c.purus}</p>
              </div>
              <div className="px-6 pb-6 sm:py-8">
                <p className="body-copy text-[0.9375rem] opacity-50">{c.others}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

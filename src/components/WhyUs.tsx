import { Check, X, Sparkles } from 'lucide-react';
import { COMPARISONS } from '../lib/content';
import { Section, SectionHeader } from './Section';
import Reveal from './Reveal';

const WHY_IMAGE =
  'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1000&q=72';

export default function WhyUs() {
  return (
    <Section id="why-us" width="wide">
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        {/* Left: pitch + image */}
        <div>
          <SectionHeader
            align="left"
            eyebrow="Why Purus Clean"
            title="Reliable, transparent, and genuinely eco-friendly"
            lede="Most cleaning complaints come down to three things: the price moved, the cleaner changed, or nobody put it right. We built the business around removing all three."
          />

          <Reveal delay={0.1} className="mt-9">
            <div className="relative overflow-hidden rounded-3xl border border-line">
              <img
                src={WHY_IMAGE}
                alt="A cleaner wiping down a kitchen worktop in a bright home"
                className="h-64 w-full object-cover sm:h-80"
                loading="lazy"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent"
              />
              <div className="absolute inset-x-5 bottom-5">
                <p className="flex items-center gap-2 font-display text-sm font-bold text-white">
                  <Sparkles className="h-4 w-4 text-accent-tint" />
                  Clean spaces. Pure results.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Right: comparison */}
        <Reveal delay={0.12}>
          <div className="overflow-hidden rounded-3xl border border-line bg-white">
            <div className="grid grid-cols-[1fr_1fr] border-b border-line bg-canvas sm:grid-cols-[0.8fr_1.1fr_1.1fr]">
              <div className="hidden px-5 py-4 sm:block" />
              <div className="border-l border-line px-5 py-4">
                <p className="font-display text-sm font-extrabold text-accent-dark">
                  Purus Clean
                </p>
              </div>
              <div className="border-l border-line px-5 py-4">
                <p className="font-display text-sm font-extrabold text-subtle">
                  Standard agency
                </p>
              </div>
            </div>

            {COMPARISONS.map((c) => (
              <div
                key={c.point}
                className="grid grid-cols-[1fr_1fr] border-b border-line last:border-0 sm:grid-cols-[0.8fr_1.1fr_1.1fr]"
              >
                <div className="col-span-2 bg-canvas px-5 py-2.5 sm:col-span-1 sm:bg-transparent sm:py-5">
                  <p className="font-display text-[0.8125rem] font-bold uppercase tracking-wide text-ink sm:normal-case sm:tracking-normal">
                    {c.point}
                  </p>
                </div>
                <div className="border-l border-line px-5 py-4 sm:py-5">
                  <p className="flex items-start gap-2 text-[0.8125rem] leading-relaxed text-ink">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={3} />
                    {c.purus}
                  </p>
                </div>
                <div className="border-l border-line px-5 py-4 sm:py-5">
                  <p className="flex items-start gap-2 text-[0.8125rem] leading-relaxed text-subtle">
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-slate-300" strokeWidth={3} />
                    {c.others}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

import { CREDENTIALS } from '../lib/content';
import Reveal from './Reveal';

export default function TrustStrip() {
  return (
    <section aria-label="Our credentials" className="border-y border-line bg-white">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-2 divide-line sm:grid-cols-4 sm:divide-x">
          {CREDENTIALS.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.07}>
              <div className="px-2 py-7 text-center sm:px-6 sm:py-8">
                <p className="font-display text-[0.8125rem] font-extrabold uppercase tracking-[0.16em] text-ink/75">
                  {c.name}
                </p>
                <p className="mt-1.5 text-[0.8125rem] text-subtle">{c.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

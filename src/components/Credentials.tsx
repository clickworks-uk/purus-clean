import { CREDENTIALS } from '../lib/content';
import Reveal from './Reveal';

export default function Credentials() {
  return (
    <section aria-label="Our credentials" className="bg-ink px-6 py-24 text-paper sm:px-10">
      <div className="mx-auto grid w-full max-w-[1400px] gap-px bg-white/22 sm:grid-cols-2 lg:grid-cols-4">
        {CREDENTIALS.map((c, i) => (
          <Reveal key={c.name} delay={i * 0.06} className="h-full">
            <div className="flex h-full flex-col items-center justify-center bg-ink px-6 py-10 text-center">
              <p className="text-sm font-medium uppercase tracking-[0.18em]">
                {c.name}
              </p>
              <p className="body-copy mt-2.5 text-sm">{c.detail}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

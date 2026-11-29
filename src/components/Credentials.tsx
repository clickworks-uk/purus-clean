import { CREDENTIALS } from '../lib/content';
import Reveal from './Reveal';

export default function Credentials() {
  return (
    <section aria-label="Our credentials" className="bg-ink px-6 py-16 sm:px-10">
      <div className="mx-auto grid w-full max-w-[1400px] gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {CREDENTIALS.map((c, i) => (
          <Reveal key={c.name} delay={i * 0.06}>
            <div className="border border-line px-6 py-6 text-center transition-colors duration-500 hover:border-accent/50">
              <p className="text-[0.8125rem] uppercase tracking-[0.2em]">{c.name}</p>
              <p className="mt-2 text-[0.75rem] font-light text-muted">{c.detail}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

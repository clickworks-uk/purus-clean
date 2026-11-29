import { Sparkles } from 'lucide-react';
import { CONTACT } from '../lib/content';

const COLUMNS = [
  {
    heading: 'Explore',
    links: [
      { label: 'Services', href: '#services' },
      { label: 'Prices', href: '#prices' },
      { label: 'Why Us', href: '#why-us' },
      { label: 'Process', href: '#process' },
      { label: 'Reviews', href: '#reviews' },
    ],
  },
  {
    heading: 'Services',
    links: [
      { label: 'Regular domestic', href: '#services' },
      { label: 'Deep cleaning', href: '#services' },
      { label: 'End of tenancy', href: '#services' },
      { label: 'Commercial & office', href: '#services' },
      { label: 'Carpet & upholstery', href: '#services' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
      { label: 'Insurance & cover', href: '#' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent text-white">
                <Sparkles className="h-[18px] w-[18px]" strokeWidth={2.4} />
              </span>
              <span className="font-display text-[1.0625rem] font-extrabold tracking-tight text-ink">
                Purus<span className="text-accent">Clean</span>
              </span>
            </div>
            <p className="mt-5 max-w-xs text-[0.9375rem] leading-relaxed text-muted">
              {CONTACT.areaLong}. Insured, DBS-checked and eco-friendly as
              standard.
            </p>
            <p className="mt-5 font-display text-[0.6875rem] font-bold uppercase tracking-[0.18em] text-accent">
              {CONTACT.tagline}
            </p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.heading}>
              <p className="eyebrow text-subtle">{col.heading}</p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="text-[0.9375rem] text-muted transition-colors hover:text-accent"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-line pt-7 sm:flex-row">
          <p className="text-[0.8125rem] text-subtle">
            © {new Date().getFullYear()} Purus Clean. All rights reserved.
          </p>
          <p className="text-[0.8125rem] text-subtle">
            Serving the {CONTACT.areaShort}
          </p>
        </div>
      </div>
    </footer>
  );
}

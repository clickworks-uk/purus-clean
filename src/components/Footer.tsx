import Logo from './Logo';

const COLUMNS = [
  {
    heading: 'Explore',
    links: [
      { label: 'Home', href: '#top' },
      { label: 'Services', href: '#services' },
      { label: 'Prices', href: '#prices' },
      { label: 'Get a Quote', href: '#quote' },
      { label: 'Reviews', href: '#testimonials' },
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
    <footer className="border-t border-white/10 bg-black px-6 py-20 sm:px-10">
      <div className="mx-auto w-full max-w-[1400px]">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <Logo size="lg" />
            <p className="mt-8 max-w-xs text-[0.875rem] font-light leading-relaxed text-muted">
              Cleaning homes, businesses and rental properties across the West
              Midlands — insured, DBS-checked and eco-friendly as standard.
            </p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.heading}>
              <p className="text-[0.625rem] uppercase tracking-[0.24em] text-fg/40">
                {col.heading}
              </p>
              <ul className="mt-6 space-y-3.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="text-[0.875rem] font-light text-muted transition-colors duration-300 hover:text-accent"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <p className="text-[0.625rem] uppercase tracking-[0.24em] text-fg/40">
              Contact
            </p>
            <ul className="mt-6 space-y-3.5 text-[0.875rem] font-light text-muted">
              <li>West Midlands, United Kingdom</li>
              <li>Mon–Sun, 7 days a week</li>
              <li>
                <a href="#contact" className="transition-colors hover:text-accent">
                  Send an enquiry
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-[0.75rem] font-light text-fg/35">
            © {new Date().getFullYear()} Purus Clean. All rights reserved.
          </p>
          <p className="text-[0.6875rem] uppercase tracking-[0.22em] text-fg/35">
            Clean spaces. Pure results.
          </p>
        </div>
      </div>
    </footer>
  );
}

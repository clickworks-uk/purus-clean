import Logo from './Logo';

const COLUMNS = [
  {
    heading: 'Explore',
    links: [
      { label: 'Services', href: '#services' },
      { label: 'Prices', href: '#prices' },
      { label: 'Get a quote', href: '#quote' },
      { label: 'About', href: '#about' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Privacy policy', href: '#' },
      { label: 'Terms of service', href: '#' },
      { label: 'Insurance and cover', href: '#' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/22 bg-ink px-6 py-20 text-paper sm:px-10">
      <div className="mx-auto w-full max-w-[1400px]">
        <div className="grid gap-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            {/* Clear space around the logo: the height of the capital P. */}
            <Logo variant="primary" tone="white" width={220} />
            <p className="body-copy mt-10 max-w-xs text-[0.875rem]">
              Cleaning homes, businesses and rental properties across the West
              Midlands. Insured, DBS-checked and eco-friendly as standard.
            </p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.heading}>
              <p className="text-xs font-medium uppercase tracking-[0.2em]">
                {col.heading}
              </p>
              <ul className="mt-6 space-y-3.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="body-copy text-[0.875rem] transition-opacity duration-300 hover:opacity-55"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em]">Contact</p>
            <ul className="body-copy mt-6 space-y-3.5 text-[0.875rem]">
              <li>West Midlands, United Kingdom</li>
              <li>Seven days a week</li>
              <li>
                <a href="#contact" className="transition-opacity hover:opacity-55">
                  Send an enquiry
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-20 flex flex-col items-center justify-between gap-4 border-t border-white/22 pt-8 sm:flex-row">
          <p className="body-copy text-[0.8125rem]">
            © {new Date().getFullYear()} Purus Clean. All rights reserved.
          </p>
          <p className="text-xs font-medium uppercase tracking-[0.2em]">
            Cleaning solutions
          </p>
        </div>
      </div>
    </footer>
  );
}

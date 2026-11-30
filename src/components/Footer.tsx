import { Link } from 'react-router-dom';
import Logo from './Logo';

const COLUMNS = [
  {
    heading: 'Explore',
    links: [
      { label: 'Services', href: '/services' },
      { label: 'Homes', href: '/homes' },
      { label: 'Workplaces', href: '/workplaces' },
      { label: 'Reviews', href: '/reviews' },
      { label: 'FAQs', href: '/faqs' },
      { label: 'Contact', href: '/contact' },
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
    <footer className="border-t border-line bg-ink px-6 py-16 sm:px-10">
      <div className="mx-auto w-full max-w-[1400px]">
        <div className="grid gap-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            {/* Clear space around the logo: the height of the capital P. */}
            <Logo variant="primary" tone="white" width={220} />
            <p className="mt-9 max-w-xs text-[0.875rem] font-light leading-relaxed text-muted">
              Cleaning homes, businesses and rental properties across the West
              Midlands. Insured, DBS-checked and eco-friendly as standard.
            </p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.heading}>
              <p className="text-[0.625rem] uppercase tracking-[0.24em] text-muted">
                {col.heading}
              </p>
              <ul className="mt-6 space-y-3.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      to={l.href}
                      className="text-[0.875rem] font-light text-muted transition-colors duration-300 hover:text-accent"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <p className="text-[0.625rem] uppercase tracking-[0.24em] text-muted">Contact</p>
            <ul className="mt-6 space-y-3.5 text-[0.875rem] font-light text-muted">
              <li>West Midlands, United Kingdom</li>
              <li>Seven days a week</li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-accent">
                  Send an enquiry
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-line pt-8 sm:flex-row">
          <p className="text-[0.8125rem] font-light text-muted">
            © {new Date().getFullYear()} Purus Clean. All rights reserved.
          </p>
          <p className="text-[0.625rem] uppercase tracking-[0.24em] text-muted">
            Cleaning solutions
          </p>
        </div>
      </div>
    </footer>
  );
}

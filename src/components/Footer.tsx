import { Link } from 'react-router-dom';
import TrustpilotReviewCollector from './TrustpilotReviewCollector';
import Logo from './Logo';
import Newsletter from './Newsletter';
import { CONTACT } from '../lib/content';

const EXPLORE = [
  { label: 'Services', href: '/services' },
  { label: 'Homes', href: '/homes' },
  { label: 'Workplaces', href: '/workplaces' },
  { label: 'Our feed', href: '/feed' },
  { label: 'FAQs', href: '/faqs' },
  { label: 'Contact', href: '/contact' },
];

const LEGAL_LINKS = [
  { label: 'Privacy policy', href: '/privacy' },
  { label: 'Terms of use', href: '/terms' },
];

const heading = 'text-[0.625rem] uppercase tracking-[0.24em] text-muted';
const link =
  'inline-block py-1 -my-1 text-[0.875rem] font-light text-muted transition-colors duration-700 hover:text-accent';

export default function Footer() {
  return (
    <footer className="border-t border-line bg-ink px-6 pb-32 pt-16 sm:px-10 sm:pb-28">
      <div className="mx-auto w-full max-w-[1400px]">
        <div className="grid gap-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <Logo variant="primary" tone="white" width={220} />
            <p className="mt-9 max-w-xs text-[0.875rem] font-light leading-relaxed text-muted">
              Cleaning homes, businesses and rental properties across the West
              Midlands.
            </p>
          </div>

          {/* Explore */}
          <div>
            <p className={heading}>Explore</p>
            <ul className="mt-6 space-y-3.5">
              {EXPLORE.map((l) => (
                <li key={l.label}>
                  <Link to={l.href} className={link}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal, with the newsletter signup beneath it.
              On mobile this drops below Contact, so the newsletter is not
              the first thing above the copyright. */}
          <div className="order-4 lg:order-none">
            <p className={heading}>Legal</p>
            <ul className="mt-6 space-y-3.5">
              {LEGAL_LINKS.map((l) => (
                <li key={l.label}>
                  <Link to={l.href} className={link}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-12">
              <Newsletter />
            </div>
          </div>

          {/* Contact, with the powered-by mark beneath it */}
          <div className="order-3 lg:order-none">
            <p className={heading}>Contact</p>
            <ul className="mt-6 space-y-3.5 text-[0.875rem] font-light text-muted">
              <li>West Midlands, United Kingdom</li>
              <li>
                <a href={`tel:${CONTACT.phoneHref}`} className="transition-colors hover:text-accent">
                  {CONTACT.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="break-all transition-colors hover:text-accent"
                >
                  {CONTACT.email}
                </a>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-accent">
                  Send an enquiry
                </Link>
              </li>
            </ul>

            {/* Label centred over the mark, so the pair reads as one lockup. */}
            <div className="mt-12 inline-block">
              {/* Same micro-label treatment as the section eyebrows, in white. */}
              <p className="text-center text-[0.6875rem] uppercase tracking-[0.2em] text-fg">
                Powered by
              </p>
              <a
                href="https://getclickworks.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Clickworks"
                className="mt-4 block transition-opacity duration-700 hover:opacity-70"
              >
                <img
                  src="/brand/clickworks.png"
                  alt="Clickworks"
                  width={210}
                  height={36}
                  className="h-auto w-[210px]"
                  loading="lazy"
                />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-line pt-10">
          <TrustpilotReviewCollector className="mx-auto max-w-sm" />
        </div>

        <div className="mt-10 border-t border-line pt-8">
          <p className="text-[0.8125rem] font-light text-muted">
            © {new Date().getFullYear()} Purus Clean. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

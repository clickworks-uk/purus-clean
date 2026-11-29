import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import Logo from './Logo';

const LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#prices', label: 'Prices' },
  { href: '#quote', label: 'Quote' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b bg-ink transition-all duration-500 ${
        scrolled ? 'border-white/22 py-3' : 'border-transparent py-5'
      }`}
    >
      {/* Clear space around the logo is the height of the capital P. */}
      <nav className="mx-auto flex w-full max-w-[1400px] items-center justify-between gap-8 px-6 sm:px-10">
        <a href="#top" aria-label="Purus Clean — home" className="block py-1">
          <Logo variant="primary" tone="white" width={188} />
        </a>

        <ul className="hidden items-center gap-9 lg:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-xs font-medium uppercase tracking-[0.16em] text-paper transition-opacity duration-300 hover:opacity-60"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-5">
          <a href="#quote" className="btn btn-on-ink hidden !px-6 !py-3 !text-xs sm:inline-flex">
            Get a quote
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="text-paper lg:hidden"
          >
            {open ? <X className="h-6 w-6" strokeWidth={1.5} /> : <Menu className="h-6 w-6" strokeWidth={1.5} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-x-0 top-full border-y border-white/22 bg-ink px-6 pb-8 pt-1 sm:px-10 lg:hidden"
          >
            <ul className="flex flex-col">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block border-b border-white/22 py-4 text-sm font-medium uppercase tracking-[0.16em] text-paper"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <a href="#quote" onClick={() => setOpen(false)} className="btn btn-on-ink mt-7 w-full">
              Get a quote
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

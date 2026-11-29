import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import Logo from './Logo';

const LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#work', label: 'Our work' },
  { href: '#prices', label: 'Prices' },
  { href: '#quote', label: 'Get a quote' },
  { href: '#about', label: 'Why us' },
  { href: '#faq', label: 'Questions' },
  { href: '#contact', label: 'Contact' },
];

/**
 * Minimal bar: logo, a single Enquire button and the menu. The full
 * navigation lives in the sheet at every breakpoint, which keeps the top of
 * the page quiet.
 */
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

  /* Escape closes the sheet. */
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-500 ${
        scrolled
          ? 'border-line bg-ink/92 py-3 backdrop-blur-xl'
          : 'border-transparent bg-ink py-5'
      }`}
    >
      <nav className="mx-auto flex w-full max-w-[1400px] items-center justify-between gap-6 px-6 sm:px-10">
        <a href="#top" aria-label="Purus Clean — home" className="block py-1">
          <Logo variant="primary" tone="white" width={180} />
        </a>

        <div className="flex items-center gap-4 sm:gap-6">
          <a href="#contact" className="btn-ghost !px-6 !py-3">
            Enquire
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="text-fg transition-colors hover:text-accent"
          >
            {open ? <X className="h-7 w-7" strokeWidth={1.1} /> : <Menu className="h-7 w-7" strokeWidth={1.1} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-full max-h-[80vh] overflow-y-auto border-y border-line bg-ink px-6 pb-9 pt-2 sm:px-10"
          >
            <ul className="mx-auto w-full max-w-[1400px]">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block border-b border-line py-4 text-sm font-light uppercase tracking-[0.18em] text-fg transition-colors hover:text-accent"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import Logo from './Logo';

const LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#work', label: 'Our work' },
  { href: '#prices', label: 'Prices' },
  { href: '#quote', label: 'Quote' },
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
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-500 ${
        scrolled
          ? 'border-line bg-ink/92 py-3 backdrop-blur-xl'
          : 'border-transparent bg-gradient-to-b from-ink/95 to-transparent py-5'
      }`}
    >
      <nav className="mx-auto flex w-full max-w-[1400px] items-center justify-between gap-8 px-6 sm:px-10">
        <a href="#top" aria-label="Purus Clean — home" className="block py-1">
          <Logo variant="primary" tone="white" width={180} />
        </a>

        <ul className="hidden items-center gap-9 lg:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-xs uppercase tracking-[0.18em] text-fg/75 transition-colors duration-300 hover:text-accent"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-5">
          <a href="#quote" className="btn-ghost hidden sm:inline-flex">
            Get a quote
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="text-fg transition-colors hover:text-accent lg:hidden"
          >
            {open ? <X className="h-6 w-6" strokeWidth={1.3} /> : <Menu className="h-6 w-6" strokeWidth={1.3} />}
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
            className="absolute inset-x-0 top-full border-y border-line bg-ink px-6 pb-8 pt-1 sm:px-10 lg:hidden"
          >
            <ul className="flex flex-col">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block border-b border-line py-4 text-sm font-light uppercase tracking-[0.18em] text-fg"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <a href="#quote" onClick={() => setOpen(false)} className="btn mt-7 w-full">
              Get a quote
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

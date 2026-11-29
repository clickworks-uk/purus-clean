import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import Logo from './Logo';

const LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#prices', label: 'Prices' },
  { href: '#quote', label: 'Quote' },
  { href: '#about', label: 'About' },
  { href: '#testimonials', label: 'Reviews' },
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
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-500 ease-in-out ${
        scrolled
          ? 'border-line bg-ink/90 py-4 backdrop-blur-xl'
          : 'border-transparent bg-transparent py-6'
      }`}
    >
      <nav className="mx-auto flex w-full max-w-[1400px] items-center justify-between gap-8 px-6 sm:px-10">
        <a href="#top" aria-label="Purus Clean — home">
          <Logo />
        </a>

        <ul className="hidden items-center gap-9 lg:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-xs font-normal uppercase tracking-[0.2em] text-fg/70 transition-colors duration-300 hover:text-accent"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <a href="#contact" className="btn-ghost hidden sm:inline-flex">
            Enquire
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="text-fg transition-colors hover:text-accent lg:hidden"
          >
            {open ? <X className="h-6 w-6" strokeWidth={1.2} /> : <Menu className="h-6 w-6" strokeWidth={1.2} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-x-0 top-full border-y border-line bg-ink px-6 pb-8 pt-2 sm:px-10 lg:hidden"
          >
            <ul className="flex flex-col">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block border-b border-line py-4 text-sm font-light uppercase tracking-[0.2em] text-fg"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <a href="#contact" onClick={() => setOpen(false)} className="btn mt-7 w-full">
              Enquire
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import Logo from './Logo';

const LINKS = [
  { href: '#top', label: 'Home' },
  { href: '#services', label: 'Services' },
  { href: '#homes', label: 'Homes' },
  { href: '#work', label: 'Our work' },
  { href: '#workplaces', label: 'Workplaces' },
  { href: '#faq', label: 'FAQs' },
  { href: '#reviews', label: 'Reviews' },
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

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[60] border-b transition-all duration-500 ${
          scrolled && !open
            ? 'border-line bg-ink/90 py-2.5 backdrop-blur-xl'
            : 'border-transparent bg-transparent py-4'
        }`}
      >
        <nav className="mx-auto flex w-full max-w-[1400px] items-center justify-between gap-6 px-6 sm:px-10">
          <a href="#top" aria-label="Purus Clean — home" className="block py-1">
            <Logo variant="primary" tone="white" width={148} allowBelowMinimum />
          </a>

          <div className="flex items-center gap-4">
            <a href="#contact" className="btn-ghost !px-5 !py-2.5 !text-[0.6875rem]">
              Enquire
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              className="text-fg transition-colors hover:text-accent"
            >
              {open ? <X className="h-5 w-5" strokeWidth={1.4} /> : <Menu className="h-5 w-5" strokeWidth={1.4} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Full-page overlay menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[55] flex items-center justify-center bg-ink/97 backdrop-blur-xl"
          >
            <nav className="w-full max-w-[1400px] px-6 sm:px-10">
              <ul className="flex flex-col items-center gap-1 sm:gap-2">
                {LINKS.map((l, i) => (
                  <motion.li
                    key={l.href}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.08 + i * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <a
                      href={l.href}
                      onClick={() => setOpen(false)}
                      className="block py-2 text-center text-[1.75rem] font-light tracking-tight text-fg transition-colors duration-300 hover:text-accent sm:text-[2.5rem]"
                    >
                      {l.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

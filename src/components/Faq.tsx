import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FAQS } from '../lib/content';
import { Section, SectionHeader } from './Section';
import Reveal from './Reveal';

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Section id="faq" width="narrow">
      <SectionHeader eyebrow="Questions" title="Before you book" />

      <div className="mt-16 border-t border-line">
        {FAQS.map((f, i) => {
          const isOpen = open === i;
          return (
            <Reveal key={f.q} delay={i * 0.04}>
              <div className="border-b border-line">
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="group flex w-full items-start justify-between gap-8 py-6 text-left"
                  >
                    <span
                      className={`text-[1.0625rem] font-light transition-colors duration-300 ${
                        isOpen ? 'text-accent' : 'text-fg-pure group-hover:text-accent'
                      }`}
                    >
                      {f.q}
                    </span>
                    <span
                      aria-hidden
                      className={`mt-2 text-lg font-extralight leading-none transition-all duration-400 ${
                        isOpen ? 'rotate-45 text-accent' : 'text-fg/40'
                      }`}
                    >
                      +
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-7 pr-10 text-[0.9375rem] font-light leading-relaxed text-muted">
                        {f.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

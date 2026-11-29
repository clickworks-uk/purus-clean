import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FAQS } from '../lib/content';
import { Section, SectionHeader } from './Section';
import Reveal from './Reveal';

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Section id="faq" tone="paper" width="narrow">
      <SectionHeader tone="paper" eyebrow="Questions" title="Before you book" />

      <div className="mt-16 border-t border-black/16">
        {FAQS.map((f, i) => {
          const isOpen = open === i;
          return (
            <Reveal key={f.q} delay={i * 0.04}>
              <div className="border-b border-black/16">
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="group flex w-full items-start justify-between gap-8 py-6 text-left"
                  >
                    <span
                      className={`text-[1.0625rem] font-medium transition-opacity duration-300 ${
                        isOpen ? 'opacity-100' : 'group-hover:opacity-55'
                      }`}
                    >
                      {f.q}
                    </span>
                    <span
                      aria-hidden
                      className={`mt-1 text-xl font-light leading-none transition-transform duration-300 ${
                        isOpen ? 'rotate-45' : ''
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
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="body-copy max-w-2xl pb-8 pr-10 text-[0.9375rem]">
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

import { useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { FAQS } from '../lib/content';
import { EASE, SPEED } from '../lib/motion';
import Reveal from './Reveal';

interface Props {
  /** Hide the heading block when the page already has a masthead. */
  headless?: boolean;
}

export default function Faq({ headless = false }: Props) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="scroll-mt-20 bg-ink px-6 py-20 sm:px-10 lg:py-28">
      <div className="mx-auto w-full max-w-5xl">
        {!headless && (
          <Reveal>
            <p className="eyebrow">FAQs</p>
            <h2 className="mt-5 text-[1.875rem] sm:text-[2.5rem] lg:text-[3rem]">
              Everything you need to know
            </h2>
          </Reveal>
        )}

        <div className={`border-t border-line ${headless ? '' : 'mt-12'}`}>
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 0.03}>
                <div className="border-b border-line">
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      className="group flex w-full items-center justify-between gap-8 py-6 text-left sm:py-7"
                    >
                      <span className="text-[1.0625rem] font-light leading-snug transition-colors duration-700 group-hover:text-accent sm:text-[1.25rem]">
                        {f.q}
                      </span>
                      <span
                        aria-hidden
                        className={`grid h-10 w-10 shrink-0 place-items-center rounded-full bg-fg-pure text-ink transition-transform duration-700 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      >
                        <ArrowDown className="h-4 w-4" strokeWidth={1.8} />
                      </span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.38 * SPEED, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-3xl pb-7 pr-14 text-[0.9375rem] font-light leading-relaxed text-muted">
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
      </div>
    </section>
  );
}

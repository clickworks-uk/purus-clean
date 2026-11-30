import { motion, useReducedMotion } from 'framer-motion';
import type { ReactNode } from 'react';
import { BASE_DURATION, EASE, SPEED } from '../lib/motion';

interface Props {
  children: ReactNode;
  /** Stagger offset in seconds, before the global SPEED scaling. */
  delay?: number;
  className?: string;
  /** Distance travelled on entry, in pixels. */
  y?: number;
}

/** Subtle one-shot scroll reveal. Respects prefers-reduced-motion. */
export default function Reveal({ children, delay = 0, className, y = 22 }: Props) {
  const reduce = useReducedMotion();

  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{
        duration: BASE_DURATION * SPEED,
        delay: delay * SPEED,
        ease: EASE,
      }}
    >
      {children}
    </motion.div>
  );
}

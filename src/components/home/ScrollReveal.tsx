'use client';

import { motion, useInView } from 'motion/react';
import { useRef, type PropsWithChildren } from 'react';
import { useHomeMotion } from './HomeMotion';

export function ScrollReveal({
  children,
  className,
  delay = 0,
}: PropsWithChildren<{ className?: string; delay?: number }>) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { once: true, amount: 'some', margin: '0px 0px -24px 0px' });
  const { paused, reducedMotion } = useHomeMotion();

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={false}
      animate={visible || reducedMotion || paused ? { opacity: 1, y: 0 } : { opacity: 0.72, y: 12 }}
      transition={
        reducedMotion || paused
          ? { duration: 0 }
          : { duration: 0.46, delay: visible ? delay : 0, ease: [0.2, 0.66, 0.28, 1] }
      }
    >
      {children}
    </motion.div>
  );
}
'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { useEffect, useState, type ReactNode } from 'react';
import { pageTransition } from '@/lib/motion';

type RouteTransitionProps = {
  children: ReactNode;
};

export default function RouteTransition({ children }: Readonly<RouteTransitionProps>) {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [hasHydrated, setHasHydrated] = useState(false);

  useEffect(() => {
    setHasHydrated(true);
  }, []);

  const shouldAnimate = hasHydrated && !reduceMotion;

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        variants={pageTransition}
        initial={shouldAnimate ? 'initial' : false}
        animate={shouldAnimate ? 'animate' : undefined}
        exit={shouldAnimate ? 'exit' : undefined}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}


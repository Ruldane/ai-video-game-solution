'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { TargetAndTransition } from 'framer-motion';
import { useTheme } from '@/hooks/useTheme';

interface TransitionVariant {
  initial: TargetAndTransition;
  animate: TargetAndTransition;
  exit: TargetAndTransition;
}

export function ThemeTransition({ children }: { children: React.ReactNode }) {
  const { isTransitioning, currentTheme } = useTheme();
  const transitionType = currentTheme.transitions.type;

  const overlayVariants: Record<string, TransitionVariant> = {
    dissolve: {
      initial: { opacity: 0 },
      animate: { opacity: 0.5 },
      exit: { opacity: 0 },
    },
    portal: {
      initial: { clipPath: 'circle(0% at 50% 50%)', opacity: 1 },
      animate: { clipPath: 'circle(150% at 50% 50%)', opacity: 1 },
      exit: { opacity: 0 },
    },
    glitch: {
      initial: { opacity: 0, x: 0 },
      animate: { opacity: 0.7, x: [0, -5, 5, -3, 3, 0] },
      exit: { opacity: 0 },
    },
    fade: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
    },
  };

  const variant = overlayVariants[transitionType] || overlayVariants.fade;

  return (
    <div style={{ position: 'relative' }}>
      {children}
      <AnimatePresence>
        {isTransitioning && (
          <motion.div
            key="theme-transition-overlay"
            initial={variant.initial}
            animate={variant.animate}
            exit={variant.exit}
            transition={{ duration: 0.8 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 40,
              background: transitionType === 'glitch'
                ? 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.3) 2px, rgba(0,0,0,0.3) 4px)'
                : 'var(--color-background)',
              pointerEvents: 'none',
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

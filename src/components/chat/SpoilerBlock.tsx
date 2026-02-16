'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface SpoilerBlockProps {
  children: React.ReactNode;
  disabled?: boolean;
}

export function SpoilerBlock({ children, disabled }: SpoilerBlockProps) {
  const [revealed, setRevealed] = useState(disabled || false);

  if (disabled) return <>{children}</>;

  return (
    <div
      onClick={() => setRevealed(true)}
      aria-expanded={revealed}
      style={{ position: 'relative', cursor: revealed ? 'default' : 'pointer' }}
    >
      <motion.div
        animate={{ filter: revealed ? 'blur(0px)' : 'blur(8px)' }}
        transition={{ duration: 0.3 }}
        style={{ userSelect: revealed ? 'auto' : 'none' }}
      >
        {children}
      </motion.div>
      {!revealed && (
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '14px',
            color: 'var(--color-text-muted)',
            fontWeight: 600,
          }}
        >
          Click to reveal spoiler
        </motion.div>
      )}
    </div>
  );
}

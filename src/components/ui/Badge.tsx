'use client';

import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  color?: string;
}

export function Badge({ children, color }: BadgeProps) {
  return (
    <span
      style={{
        display: 'inline-block',
        padding: '2px 10px',
        borderRadius: '9999px',
        fontSize: '12px',
        fontWeight: 600,
        background: color
          ? `${color}33`
          : 'color-mix(in srgb, var(--color-accent) 20%, transparent)',
        color: color || 'var(--color-accent)',
      }}
    >
      {children}
    </span>
  );
}

'use client';

import React from 'react';

export function TypingIndicator() {
  return (
    <div style={{ display: 'flex', gap: '4px', padding: '8px 12px', alignItems: 'center' }}>
      {[0, 1, 2].map(i => (
        <div
          key={i}
          style={{
            width: '8px',
            height: '8px',
            borderRadius: '50%',
            background: 'var(--color-accent)',
            boxShadow: '0 0 6px var(--glow-color)',
            animation: `bounce 0.6s ${i * 150}ms ease-in-out infinite alternate`,
          }}
        />
      ))}
      <style>{`
        @keyframes bounce {
          0% { transform: translateY(0); }
          100% { transform: translateY(-6px); }
        }
      `}</style>
    </div>
  );
}

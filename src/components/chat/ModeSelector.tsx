'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, Wrench, Map } from 'lucide-react';
import type { ChatMode } from '@/types/chat';
import { useMediaQuery } from '@/hooks/useMediaQuery';

interface ModeSelectorProps {
  mode: ChatMode;
  onModeChange: (mode: ChatMode) => void;
}

const modes: { value: ChatMode; label: string; icon: React.ReactNode }[] = [
  { value: 'tips', label: 'Tips & Advice', icon: <Lightbulb size={16} /> },
  { value: 'build', label: 'Build Optimizer', icon: <Wrench size={16} /> },
  { value: 'walkthrough', label: 'Walkthrough', icon: <Map size={16} /> },
];

export function ModeSelector({ mode, onModeChange }: ModeSelectorProps) {
  const isMobile = useMediaQuery('(max-width: 768px)');

  return (
    <div style={{
      display: 'flex',
      gap: '4px',
      padding: '4px',
      background: 'rgba(255,255,255,0.03)',
      border: '1px solid rgba(255,255,255,0.06)',
      borderRadius: '14px',
      position: 'relative',
      backdropFilter: 'blur(8px)',
    }}>
      {modes.map(m => (
        <button
          key={m.value}
          onClick={() => onModeChange(m.value)}
          aria-pressed={mode === m.value}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            padding: isMobile ? '8px 10px' : '8px 16px',
            border: 'none',
            borderRadius: '10px',
            cursor: 'pointer',
            fontSize: '13px',
            fontWeight: 500,
            fontFamily: 'var(--font-body)',
            color: mode === m.value ? '#fff' : 'var(--color-text-muted)',
            background: 'transparent',
            position: 'relative',
            zIndex: 1,
            transition: 'color 200ms',
            letterSpacing: '0.3px',
          }}
        >
          {mode === m.value && (
            <motion.div
              layoutId="mode-indicator"
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(135deg, var(--color-accent), var(--color-chat-user))',
                borderRadius: '10px',
                zIndex: -1,
                boxShadow: '0 2px 10px var(--glow-color)',
              }}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            />
          )}
          {m.icon}
          {!isMobile && <span>{m.label}</span>}
        </button>
      ))}
    </div>
  );
}

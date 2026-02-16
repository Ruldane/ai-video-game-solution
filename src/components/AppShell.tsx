'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { ThemeProvider } from '@/components/theme/ThemeProvider';
import { ParticleCanvas } from '@/components/theme/ParticleCanvas';
import { ThemeTransition } from '@/components/theme/ThemeTransition';
import { GameSelector } from '@/components/theme/GameSelector';
import { SettingsPanel } from '@/components/settings/SettingsPanel';
import { Search, Settings, Sparkles } from 'lucide-react';

function Header({ onOpenSelector, onOpenSettings }: { onOpenSelector: () => void; onOpenSettings: () => void }) {
  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 30,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '14px 24px',
        background: 'rgba(10, 10, 26, 0.6)',
        backdropFilter: 'blur(20px) saturate(1.5)',
        WebkitBackdropFilter: 'blur(20px) saturate(1.5)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      {/* Aurora border glow at bottom */}
      <div style={{
        position: 'absolute',
        bottom: -1,
        left: 0,
        right: 0,
        height: '1px',
        background: 'linear-gradient(90deg, transparent, var(--color-accent), var(--glow-color), var(--color-accent), transparent)',
        opacity: 0.6,
        animation: 'border-glow-rotate 4s linear infinite',
        backgroundSize: '200% 100%',
      }} />

      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <Sparkles size={18} style={{
          color: 'var(--color-accent)',
          filter: 'drop-shadow(0 0 6px var(--glow-color))',
        }} />
        <div
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '18px',
            fontWeight: 700,
            letterSpacing: '2px',
            color: 'var(--color-text)',
            animation: 'logoPulse 3s ease-in-out infinite',
            textTransform: 'uppercase',
          }}
        >
          GameGuide AI
        </div>
      </div>

      <div style={{ display: 'flex', gap: '4px' }}>
        <button
          onClick={onOpenSelector}
          aria-label="Open game selector"
          style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.06)',
            color: 'var(--color-text-muted)',
            cursor: 'pointer',
            padding: '8px 12px',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '13px',
            fontFamily: 'var(--font-body)',
            transition: 'all 200ms ease',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
            e.currentTarget.style.borderColor = 'var(--color-accent)';
            e.currentTarget.style.color = 'var(--color-text)';
            e.currentTarget.style.boxShadow = '0 0 15px var(--glow-color)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)';
            e.currentTarget.style.color = 'var(--color-text-muted)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        >
          <Search size={15} />
          <span style={{ opacity: 0.6 }}>Ctrl+K</span>
        </button>
        <button
          onClick={onOpenSettings}
          aria-label="Open settings"
          style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.06)',
            color: 'var(--color-text-muted)',
            cursor: 'pointer',
            padding: '8px',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            transition: 'all 200ms ease',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = 'rgba(255,255,255,0.08)';
            e.currentTarget.style.color = 'var(--color-text)';
            (e.currentTarget.querySelector('svg') as SVGElement).style.transform = 'rotate(90deg)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
            e.currentTarget.style.color = 'var(--color-text-muted)';
            (e.currentTarget.querySelector('svg') as SVGElement).style.transform = 'rotate(0deg)';
          }}
        >
          <Settings size={18} style={{ transition: 'transform 300ms ease' }} />
        </button>
      </div>
    </header>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const [selectorOpen, setSelectorOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    const handle = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setSelectorOpen(v => !v);
      }
    };
    window.addEventListener('keydown', handle);
    return () => window.removeEventListener('keydown', handle);
  }, []);

  const openSelector = useCallback(() => setSelectorOpen(true), []);
  const openSettings = useCallback(() => setSettingsOpen(true), []);

  return (
    <ThemeProvider>
      <ParticleCanvas />
      <div style={{ position: 'relative', zIndex: 1, minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Header onOpenSelector={openSelector} onOpenSettings={openSettings} />
        <ThemeTransition>
          <main style={{ flex: 1 }}>{children}</main>
        </ThemeTransition>
      </div>
      <GameSelector isOpen={selectorOpen} onClose={() => setSelectorOpen(false)} />
      <SettingsPanel isOpen={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </ThemeProvider>
  );
}

'use client';

import { Hero } from '@/components/landing/Hero';
import { GameCarousel } from '@/components/landing/GameCarousel';
import { FeatureCards } from '@/components/landing/FeatureCards';
import { LiveDemo } from '@/components/landing/LiveDemo';
import { Sparkles } from 'lucide-react';

export default function Home() {
  return (
    <div>
      <Hero />

      {/* Section divider with glow */}
      <div style={{
        maxWidth: '600px',
        margin: '0 auto',
        height: '1px',
        background: 'linear-gradient(90deg, transparent, var(--color-accent), transparent)',
        opacity: 0.3,
      }} />

      <GameCarousel />

      <div style={{
        maxWidth: '600px',
        margin: '0 auto',
        height: '1px',
        background: 'linear-gradient(90deg, transparent, var(--color-accent), transparent)',
        opacity: 0.3,
      }} />

      <FeatureCards />

      <div style={{
        maxWidth: '600px',
        margin: '0 auto',
        height: '1px',
        background: 'linear-gradient(90deg, transparent, var(--color-accent), transparent)',
        opacity: 0.3,
      }} />

      <LiveDemo />

      {/* Enchanted footer */}
      <footer style={{
        padding: '48px 20px',
        textAlign: 'center',
        background: 'rgba(255,255,255,0.02)',
        borderTop: '1px solid rgba(255,255,255,0.04)',
        position: 'relative',
      }}>
        {/* Top glow line */}
        <div style={{
          position: 'absolute',
          top: -1,
          left: '20%',
          right: '20%',
          height: '1px',
          background: 'linear-gradient(90deg, transparent, var(--color-accent), transparent)',
          opacity: 0.4,
        }} />

        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          marginBottom: '8px',
        }}>
          <Sparkles size={14} style={{ color: 'var(--color-accent)', opacity: 0.6 }} />
          <div style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '15px',
            color: 'var(--color-text)',
            letterSpacing: '2px',
            textTransform: 'uppercase',
          }}>
            Built with GameGuide AI
          </div>
          <Sparkles size={14} style={{ color: 'var(--color-accent)', opacity: 0.6 }} />
        </div>
        <div style={{
          fontSize: '13px',
          color: 'var(--color-text-muted)',
          fontFamily: 'var(--font-body)',
          fontWeight: 300,
        }}>
          Powered by AI &middot; {new Date().getFullYear()}
        </div>
      </footer>
    </div>
  );
}

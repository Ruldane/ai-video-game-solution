'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Lightbulb, Wrench, Map, Zap } from 'lucide-react';

const features = [
  {
    icon: <Lightbulb size={24} />,
    title: 'Tips & Advice',
    description: 'Get spoiler-free gameplay tips, strategies, and helpful suggestions from an AI that knows your game inside out.',
    gradient: 'linear-gradient(135deg, rgba(255,193,7,0.12), rgba(255,152,0,0.06))',
    accentColor: '#FFB300',
  },
  {
    icon: <Wrench size={24} />,
    title: 'Build Optimizer',
    description: 'Optimize your character builds, loadouts, and stat allocations with detailed, structured recommendations.',
    gradient: 'linear-gradient(135deg, rgba(108,60,225,0.12), rgba(123,97,255,0.06))',
    accentColor: 'var(--color-accent)',
  },
  {
    icon: <Map size={24} />,
    title: 'Walkthrough Mode',
    description: 'Stuck on a boss or puzzle? Get progressive hints that help you through without ruining the experience.',
    gradient: 'linear-gradient(135deg, rgba(76,175,80,0.12), rgba(129,199,132,0.06))',
    accentColor: '#66BB6A',
  },
];

export function FeatureCards() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState<Set<number>>(new Set());

  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const idx = Number(e.target.getAttribute('data-index'));
          setVisible(prev => new Set(prev).add(idx));
        }
      });
    }, { threshold: 0.2 });

    const cards = containerRef.current?.querySelectorAll('[data-index]');
    cards?.forEach(c => obs.observe(c));
    return () => obs.disconnect();
  }, []);

  return (
    <section style={{ padding: '80px 20px' }}>
      <div style={{ textAlign: 'center', marginBottom: '48px' }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '12px',
          fontFamily: 'var(--font-body)',
          fontWeight: 600,
          color: 'var(--color-accent)',
          letterSpacing: '3px',
          textTransform: 'uppercase',
          marginBottom: '12px',
        }}>
          <Zap size={14} />
          ABILITIES
        </div>
        <h2 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
          color: 'var(--color-text)',
          margin: 0,
          letterSpacing: '1px',
        }}>
          Three Powerful Modes
        </h2>
      </div>

      <div
        ref={containerRef}
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px',
          maxWidth: '1000px',
          margin: '0 auto',
        }}
      >
        {features.map((f, i) => (
          <div
            key={f.title}
            data-index={i}
            style={{
              padding: '32px',
              background: f.gradient,
              backdropFilter: 'blur(12px)',
              border: '1px solid rgba(255,255,255,0.06)',
              borderRadius: '20px',
              transition: 'all 400ms ease',
              opacity: visible.has(i) ? 1 : 0,
              transform: visible.has(i) ? 'translateY(0) scale(1)' : 'translateY(30px) scale(0.95)',
              transitionDelay: `${i * 120}ms`,
              position: 'relative',
              overflow: 'hidden',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.boxShadow = `0 8px 40px ${f.accentColor}22, 0 0 0 1px ${f.accentColor}33`;
              e.currentTarget.style.transform = 'translateY(-4px) scale(1.02)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.boxShadow = 'none';
              e.currentTarget.style.transform = 'translateY(0) scale(1)';
            }}
          >
            {/* Accent glow orb in corner */}
            <div style={{
              position: 'absolute',
              top: '-20px',
              right: '-20px',
              width: '100px',
              height: '100px',
              borderRadius: '50%',
              background: `radial-gradient(circle, ${f.accentColor}22, transparent 70%)`,
              pointerEvents: 'none',
            }} />

            {/* Icon with glow */}
            <div style={{
              width: '52px',
              height: '52px',
              borderRadius: '14px',
              background: `${f.accentColor}15`,
              border: `1px solid ${f.accentColor}33`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '20px',
              color: f.accentColor,
              boxShadow: `0 0 20px ${f.accentColor}15`,
            }}>
              {f.icon}
            </div>

            <h3 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '18px',
              color: 'var(--color-text)',
              marginBottom: '10px',
              letterSpacing: '0.5px',
            }}>
              {f.title}
            </h3>
            <p style={{
              color: 'var(--color-text-muted)',
              fontSize: '14px',
              lineHeight: 1.7,
              fontFamily: 'var(--font-body)',
              fontWeight: 300,
              margin: 0,
            }}>
              {f.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

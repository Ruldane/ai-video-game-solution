'use client';

import React, { useEffect, useRef, useState, useMemo, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { getAllGames } from '@/themes';
import { getTheme } from '@/themes';
import { Sparkles } from 'lucide-react';

export function GameCarousel() {
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set());
  const games = useMemo(() => getAllGames().slice(0, 12), []);

  useEffect(() => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          const idx = Number(e.target.getAttribute('data-index'));
          setVisibleCards(prev => new Set(prev).add(idx));
        }
      });
    }, { threshold: 0.2 });

    const cards = containerRef.current?.querySelectorAll('[data-index]');
    cards?.forEach(c => obs.observe(c));
    return () => obs.disconnect();
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>, cardEl: HTMLDivElement) => {
    const rect = cardEl.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateX = (y - 0.5) * -15;
    const rotateY = (x - 0.5) * 15;
    cardEl.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;

    // Update holographic sheen position
    const sheen = cardEl.querySelector('[data-sheen]') as HTMLElement;
    if (sheen) {
      sheen.style.background = `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(255,255,255,0.15) 0%, transparent 60%)`;
    }
  }, []);

  const handleMouseLeave = useCallback((cardEl: HTMLDivElement) => {
    cardEl.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)';
    const sheen = cardEl.querySelector('[data-sheen]') as HTMLElement;
    if (sheen) {
      sheen.style.background = 'transparent';
    }
  }, []);

  return (
    <section style={{ padding: '80px 20px' }}>
      <div style={{
        textAlign: 'center',
        marginBottom: '48px',
      }}>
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
          <Sparkles size={14} />
          EXPLORE WORLDS
        </div>
        <h2 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
          color: 'var(--color-text)',
          margin: 0,
          letterSpacing: '1px',
        }}>
          Popular Games
        </h2>
      </div>

      <div
        ref={containerRef}
        style={{
          display: 'flex',
          gap: '20px',
          overflowX: 'auto',
          scrollSnapType: 'x mandatory',
          padding: '20px 0 30px',
          maxWidth: '1200px',
          margin: '0 auto',
        }}
      >
        {games.map((game, i) => {
          const theme = getTheme(game.slug);
          return (
            <div
              key={game.slug}
              data-index={i}
              onClick={() => router.push(`/g/${game.slug}`)}
              onMouseMove={(e) => handleMouseMove(e, e.currentTarget)}
              onMouseLeave={(e) => handleMouseLeave(e.currentTarget)}
              style={{
                minWidth: '200px',
                padding: '0',
                borderRadius: '16px',
                background: `linear-gradient(145deg, ${theme.colors.surface}, ${theme.colors.background})`,
                border: `1px solid ${theme.colors.border}`,
                cursor: 'pointer',
                scrollSnapAlign: 'start',
                transition: 'transform 150ms ease-out, box-shadow 300ms ease',
                opacity: visibleCards.has(i) ? 1 : 0,
                transitionDelay: `${i * 80}ms`,
                transformStyle: 'preserve-3d',
                position: 'relative',
                overflow: 'hidden',
                boxShadow: `0 4px 20px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.05)`,
              }}
            >
              {/* Holographic sheen overlay */}
              <div
                data-sheen
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: '16px',
                  pointerEvents: 'none',
                  transition: 'background 100ms ease',
                  zIndex: 2,
                }}
              />

              {/* Top accent bar with gradient */}
              <div style={{
                width: '100%',
                height: '4px',
                background: `linear-gradient(90deg, ${theme.colors.accent}, ${theme.colors.primary}, ${theme.colors.accent})`,
                backgroundSize: '200% 100%',
                animation: 'border-glow-rotate 3s linear infinite',
              }} />

              {/* Card content */}
              <div style={{ padding: '20px' }}>
                {/* Color orb preview */}
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '50%',
                  background: `radial-gradient(circle at 30% 30%, ${theme.colors.accent}cc, ${theme.colors.accent}44)`,
                  boxShadow: `0 0 20px ${theme.colors.accent}44`,
                  marginBottom: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '18px',
                }}>
                  <div style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: '#fff',
                    boxShadow: `0 0 6px #fff`,
                  }} />
                </div>

                <div style={{
                  fontWeight: 600,
                  fontFamily: 'var(--font-body)',
                  color: theme.colors.text,
                  fontSize: '15px',
                  marginBottom: '6px',
                }}>
                  {game.name}
                </div>
                <div style={{
                  fontSize: '12px',
                  color: theme.colors.textMuted,
                  fontFamily: 'var(--font-body)',
                  fontWeight: 400,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}>
                  <div style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    background: theme.colors.accent,
                  }} />
                  {game.genre}
                </div>
              </div>

              {/* Bottom glow line */}
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: '20%',
                right: '20%',
                height: '1px',
                background: `linear-gradient(90deg, transparent, ${theme.colors.accent}66, transparent)`,
              }} />
            </div>
          );
        })}
      </div>
    </section>
  );
}

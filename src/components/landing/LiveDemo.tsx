'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { useRouter } from 'next/navigation';
import { MessageCircle, Sparkles } from 'lucide-react';

const demoMessages = [
  { role: 'user' as const, content: "I just started Dark Souls. Any tips for a beginner?" },
  {
    role: 'ai' as const,
    content: `Great choice! Here are some essential tips:

**1. Don't rush.** Dark Souls rewards patience. Study enemy attack patterns before engaging.

**2. Level up Vigor first.** Having more HP forgives mistakes while you learn.

**3. Always check behind you.** The game loves placing enemies just around corners.

**4. Don't worry about dying.** It's part of the learning process. You only lose souls, and you can always get them back!`,
  },
  { role: 'user' as const, content: "What weapon should I start with?" },
];

export function LiveDemo() {
  const router = useRouter();
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) setVisible(true);
    }, { threshold: 0.2 });
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{
        padding: '80px 20px',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0) scale(1)' : 'translateY(40px) scale(0.97)',
        transition: 'all 0.8s ease',
      }}
    >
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
          <MessageCircle size={14} />
          PREVIEW
        </div>
        <h2 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
          color: 'var(--color-text)',
          margin: 0,
          letterSpacing: '1px',
        }}>
          See It In Action
        </h2>
      </div>

      <div style={{
        maxWidth: '640px',
        margin: '0 auto',
        background: 'rgba(255,255,255,0.02)',
        border: '1px solid rgba(255,255,255,0.06)',
        borderRadius: '20px',
        padding: '24px',
        backdropFilter: 'blur(12px)',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Decorative corner glow */}
        <div style={{
          position: 'absolute',
          top: -1,
          left: 0,
          right: 0,
          height: '1px',
          background: 'linear-gradient(90deg, transparent, var(--color-accent), transparent)',
          opacity: 0.5,
        }} />

        {/* Chat header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          marginBottom: '20px',
          paddingBottom: '16px',
          borderBottom: '1px solid rgba(255,255,255,0.06)',
        }}>
          <div style={{
            width: '32px',
            height: '32px',
            borderRadius: '10px',
            background: 'var(--color-accent)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <Sparkles size={16} color="#fff" />
          </div>
          <div>
            <div style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '14px',
              color: 'var(--color-text)',
              letterSpacing: '0.5px',
            }}>
              GameGuide AI
            </div>
            <div style={{
              fontSize: '11px',
              color: 'var(--color-accent)',
              fontFamily: 'var(--font-body)',
            }}>
              Dark Souls
            </div>
          </div>
        </div>

        {demoMessages.map((msg, i) => (
          <div
            key={i}
            style={{
              display: 'flex',
              justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
              marginBottom: '14px',
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(10px)',
              transition: `all 0.5s ease ${0.3 + i * 0.15}s`,
            }}
          >
            <div style={{
              maxWidth: '85%',
              padding: '12px 16px',
              borderRadius: msg.role === 'user' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
              background: msg.role === 'user'
                ? 'linear-gradient(135deg, var(--color-chat-user), var(--color-accent))'
                : 'rgba(255,255,255,0.04)',
              border: msg.role === 'ai' ? '1px solid rgba(255,255,255,0.06)' : 'none',
              color: 'var(--color-text)',
              fontSize: '14px',
              lineHeight: 1.7,
              whiteSpace: 'pre-wrap',
              fontFamily: 'var(--font-body)',
              fontWeight: 300,
              boxShadow: msg.role === 'user'
                ? '0 4px 15px rgba(108,60,225,0.2)'
                : '0 2px 8px rgba(0,0,0,0.15)',
            }}>
              {msg.content}
            </div>
          </div>
        ))}
      </div>

      <div style={{ textAlign: 'center', marginTop: '32px' }}>
        <Button size="lg" onClick={() => router.push('/g/default')}>
          Try it yourself
        </Button>
      </div>
    </section>
  );
}

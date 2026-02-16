'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { useRouter } from 'next/navigation';
import { Wand2, Gamepad2, Sword } from 'lucide-react';

const floatingOrbs = [
  { size: 120, top: '15%', left: '8%', color: 'var(--color-accent)', delay: 0, duration: 12 },
  { size: 80, top: '60%', right: '12%', color: 'var(--glow-color)', delay: 2, duration: 15 },
  { size: 60, top: '25%', right: '20%', color: 'var(--color-accent)', delay: 4, duration: 10 },
  { size: 40, bottom: '20%', left: '15%', color: 'var(--glow-color)', delay: 6, duration: 18 },
  { size: 90, bottom: '30%', right: '5%', color: 'var(--color-accent)', delay: 1, duration: 14 },
];

export function Hero() {
  const router = useRouter();
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [typedText, setTypedText] = useState('');
  const fullText = 'Your AI Gaming Companion';

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) setVisible(true);
    }, { threshold: 0.1 });
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setTypedText(fullText.slice(0, i));
      if (i >= fullText.length) clearInterval(interval);
    }, 70);
    return () => clearInterval(interval);
  }, [visible]);

  return (
    <section
      ref={sectionRef}
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '40px 20px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Floating magical orbs */}
      {floatingOrbs.map((orb, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            width: orb.size,
            height: orb.size,
            borderRadius: '50%',
            background: `radial-gradient(circle at 30% 30%, ${orb.color}, transparent 70%)`,
            filter: `blur(${orb.size / 3}px)`,
            opacity: 0,
            top: orb.top,
            left: (orb as { left?: string }).left,
            right: (orb as { right?: string }).right,
            bottom: (orb as { bottom?: string }).bottom,
            animation: visible ? `orb-drift ${orb.duration}s ease-in-out ${orb.delay}s infinite` : 'none',
            pointerEvents: 'none',
          }}
        />
      ))}

      {/* Radial gradient spotlight */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '800px',
        height: '800px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, var(--glow-color) 0%, transparent 70%)',
        opacity: 0.15,
        pointerEvents: 'none',
      }} />

      <div style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0) scale(1)' : 'translateY(40px) scale(0.95)',
        transition: 'opacity 1s ease, transform 1s ease',
        position: 'relative',
        zIndex: 2,
      }}>
        {/* Small magical icons floating around */}
        <div style={{
          position: 'absolute',
          top: '-40px',
          left: '-60px',
          animation: 'float 6s ease-in-out infinite',
          opacity: visible ? 0.4 : 0,
          transition: 'opacity 1s ease 0.5s',
        }}>
          <Sword size={24} style={{ color: 'var(--color-accent)' }} />
        </div>
        <div style={{
          position: 'absolute',
          top: '-20px',
          right: '-50px',
          animation: 'float-reverse 7s ease-in-out infinite',
          opacity: visible ? 0.4 : 0,
          transition: 'opacity 1s ease 0.7s',
        }}>
          <Gamepad2 size={20} style={{ color: 'var(--color-accent)' }} />
        </div>
        <div style={{
          position: 'absolute',
          bottom: '60px',
          right: '-70px',
          animation: 'float 8s ease-in-out 1s infinite',
          opacity: visible ? 0.3 : 0,
          transition: 'opacity 1s ease 0.9s',
        }}>
          <Wand2 size={18} style={{ color: 'var(--glow-color)' }} />
        </div>

        {/* Subtitle badge */}
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          padding: '6px 16px',
          borderRadius: '9999px',
          background: 'rgba(255,255,255,0.04)',
          border: '1px solid rgba(255,255,255,0.08)',
          marginBottom: '24px',
          fontSize: '13px',
          fontFamily: 'var(--font-body)',
          fontWeight: 500,
          color: 'var(--color-accent)',
          letterSpacing: '1px',
          backdropFilter: 'blur(10px)',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(10px)',
          transition: 'all 0.6s ease 0.2s',
        }}>
          <Wand2 size={14} />
          POWERED BY AI MAGIC
        </div>

        <h1 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(2.2rem, 7vw, 4.5rem)',
          fontWeight: 800,
          color: 'transparent',
          marginBottom: '20px',
          minHeight: '1.3em',
          lineHeight: 1.1,
          letterSpacing: '1px',
          backgroundImage: 'linear-gradient(135deg, var(--color-text), var(--color-accent), var(--color-text), var(--color-accent))',
          backgroundSize: '300% 100%',
          backgroundClip: 'text',
          WebkitBackgroundClip: 'text',
          animation: typedText.length >= fullText.length ? 'shimmer-text 4s ease-in-out infinite' : 'none',
        }}>
          {typedText}
          <span style={{
            opacity: typedText.length < fullText.length ? 1 : 0,
            animation: 'blink 0.7s step-end infinite',
            color: 'var(--color-accent)',
          }}>|</span>
        </h1>

        <p style={{
          fontSize: 'clamp(1rem, 2.5vw, 1.2rem)',
          color: 'var(--color-text-muted)',
          maxWidth: '520px',
          margin: '0 auto 40px',
          lineHeight: 1.7,
          fontFamily: 'var(--font-body)',
          fontWeight: 300,
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(10px)',
          transition: 'all 0.8s ease 0.4s',
        }}>
          Get AI-powered tips, build optimization, and walkthroughs for your favorite games — with dynamic themes that immerse you in each world.
        </p>

        <div style={{
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(10px)',
          transition: 'all 0.8s ease 0.6s',
        }}>
          <Button size="lg" onClick={() => router.push('/g/default')}>
            Start Chatting
          </Button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute',
        bottom: '30px',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '8px',
        opacity: visible ? 0.3 : 0,
        transition: 'opacity 1s ease 1.5s',
        animation: 'float 3s ease-in-out infinite',
      }}>
        <div style={{
          width: '20px',
          height: '32px',
          border: '2px solid var(--color-text-muted)',
          borderRadius: '10px',
          position: 'relative',
        }}>
          <div style={{
            width: '3px',
            height: '8px',
            background: 'var(--color-accent)',
            borderRadius: '2px',
            position: 'absolute',
            top: '6px',
            left: '50%',
            transform: 'translateX(-50%)',
            animation: 'float 2s ease-in-out infinite',
          }} />
        </div>
      </div>
    </section>
  );
}

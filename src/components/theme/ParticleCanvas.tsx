'use client';

import { useRef, useEffect, useCallback } from 'react';
import { useTheme } from '@/hooks/useTheme';
import { useMediaQuery } from '@/hooks/useMediaQuery';

interface Particle {
  x: number;
  y: number;
  size: number;
  speed: number;
  opacity: number;
  color: string;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  angle: number;
  spin: number;
  wobble: number;
  wobbleSpeed: number;
}

function createParticle(w: number, h: number, config: { color: string; speed: number; size: number; type: string }): Particle {
  const base: Particle = {
    x: Math.random() * w,
    y: Math.random() * h,
    size: config.size * (0.5 + Math.random()),
    speed: config.speed * (0.5 + Math.random()),
    opacity: 0.3 + Math.random() * 0.7,
    color: config.color,
    vx: 0,
    vy: 0,
    life: 0,
    maxLife: 200 + Math.random() * 300,
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.02,
    wobble: Math.random() * Math.PI * 2,
    wobbleSpeed: 0.02 + Math.random() * 0.03,
  };

  switch (config.type) {
    case 'embers':
      base.vy = -(0.5 + Math.random()) * config.speed;
      base.vx = (Math.random() - 0.5) * 0.3;
      base.y = h + base.size;
      break;
    case 'snow':
      base.vy = (0.3 + Math.random() * 0.5) * config.speed;
      base.vx = (Math.random() - 0.5) * 0.5;
      base.y = -base.size;
      break;
    case 'sparkles':
      base.vx = (Math.random() - 0.5) * 0.2;
      base.vy = (Math.random() - 0.5) * 0.2;
      break;
    case 'stardust':
      base.vx = (Math.random() - 0.5) * 0.15;
      base.vy = -0.1 - Math.random() * 0.2;
      break;
    case 'rain':
      base.vy = 4 + Math.random() * 3;
      base.vx = 1 + Math.random();
      base.y = -base.size;
      base.size = 1;
      break;
    case 'spores':
      base.vx = (Math.random() - 0.5) * 0.3;
      base.vy = (Math.random() - 0.5) * 0.3;
      break;
    case 'digital-rain':
      base.vy = 1 + Math.random() * 2;
      base.vx = 0;
      base.x = Math.floor(Math.random() * (w / 14)) * 14;
      base.y = -Math.random() * h;
      break;
    case 'fireflies':
      base.vx = (Math.random() - 0.5) * 0.5;
      base.vy = (Math.random() - 0.5) * 0.5;
      break;
    case 'blocks':
      base.vx = (Math.random() - 0.5) * 0.2;
      base.vy = -0.2 - Math.random() * 0.3;
      break;
    case 'confetti':
      base.vy = 0.5 + Math.random();
      base.vx = (Math.random() - 0.5) * 0.5;
      base.y = -base.size;
      break;
    case 'dust':
      base.vx = (Math.random() - 0.5) * 0.15;
      base.vy = (Math.random() - 0.5) * 0.1;
      base.opacity = 0.15 + Math.random() * 0.25;
      break;
    case 'fire-wisps':
      base.vy = -(0.5 + Math.random()) * config.speed;
      base.vx = (Math.random() - 0.5) * 0.4;
      base.y = h + base.size;
      break;
    case 'crystal-shards':
      base.vx = (Math.random() - 0.5) * 0.2;
      base.vy = (Math.random() - 0.5) * 0.2;
      break;
    case 'leaves':
      base.vy = 0.3 + Math.random() * 0.5;
      base.vx = (Math.random() - 0.5) * 0.3;
      base.y = -base.size;
      break;
  }

  return base;
}

function drawParticle(ctx: CanvasRenderingContext2D, p: Particle, type: string) {
  ctx.save();
  ctx.globalAlpha = p.opacity;

  switch (type) {
    case 'embers': {
      const flicker = 0.5 + Math.sin(p.life * 0.1) * 0.5;
      ctx.globalAlpha = p.opacity * flicker;
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 6;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'snow': {
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'sparkles': {
      const twinkle = 0.3 + Math.abs(Math.sin(p.life * 0.05)) * 0.7;
      ctx.globalAlpha = p.opacity * twinkle;
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 4;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * twinkle, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'stardust': {
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 3;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'rain': {
      ctx.strokeStyle = 'rgba(100,150,255,0.4)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(p.x - 2, p.y + 10);
      ctx.stroke();
      break;
    }
    case 'spores': {
      const pulse = 0.7 + Math.sin(p.life * 0.03) * 0.3;
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 8 * pulse;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * pulse, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'digital-rain': {
      ctx.fillStyle = p.color;
      ctx.font = `${10 + p.size}px monospace`;
      ctx.globalAlpha = p.opacity * (0.3 + Math.random() * 0.7);
      const ch = String.fromCharCode(0x30A0 + Math.floor(Math.random() * 96));
      ctx.fillText(ch, p.x, p.y);
      break;
    }
    case 'fireflies': {
      const glow = 0.3 + Math.abs(Math.sin(p.life * 0.04)) * 0.7;
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 12 * glow;
      ctx.globalAlpha = p.opacity * glow;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * 0.8, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'blocks': {
      ctx.fillStyle = p.color;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.fillRect(-p.size, -p.size, p.size * 2, p.size * 2);
      break;
    }
    case 'confetti': {
      ctx.fillStyle = p.color;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.fillRect(-p.size * 0.5, -p.size, p.size, p.size * 2);
      break;
    }
    case 'dust': {
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * 0.5, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'fire-wisps': {
      const fade = Math.max(0, 1 - p.life / p.maxLife);
      ctx.globalAlpha = p.opacity * fade;
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * fade, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case 'crystal-shards': {
      const shimmer = 0.5 + Math.sin(p.life * 0.05) * 0.5;
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.opacity * shimmer;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.beginPath();
      ctx.moveTo(0, -p.size * 1.5);
      ctx.lineTo(p.size, 0);
      ctx.lineTo(0, p.size * 1.5);
      ctx.lineTo(-p.size, 0);
      ctx.closePath();
      ctx.fill();
      break;
    }
    case 'leaves': {
      ctx.fillStyle = p.color;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size * 1.5, p.size * 0.7, 0, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    default: {
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.restore();
}

export function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const rafRef = useRef<number>(0);
  const { currentTheme } = useTheme();
  const isMobile = useMediaQuery('(max-width: 768px)');
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

  const particleConfig = currentTheme.particles;
  const maxCount = isMobile ? 100 : 200;
  const count = Math.min(particleConfig.count, maxCount);

  const animate = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width / (window.devicePixelRatio > 2 ? 2 : window.devicePixelRatio || 1);
    const h = canvas.height / (window.devicePixelRatio > 2 ? 2 : window.devicePixelRatio || 1);

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const particles = particlesRef.current;
    const mx = mouseRef.current.x;
    const my = mouseRef.current.y;

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life++;
      p.wobble += p.wobbleSpeed;
      p.angle += p.spin;

      // Mouse repulsion
      const dx = p.x - mx;
      const dy = p.y - my;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 100 && dist > 0) {
        const force = (100 - dist) / 100;
        p.x += (dx / dist) * force * 2;
        p.y += (dy / dist) * force * 2;
      }

      // Type-specific wandering
      if (particleConfig.type === 'fireflies') {
        p.vx += (Math.random() - 0.5) * 0.1;
        p.vy += (Math.random() - 0.5) * 0.1;
        p.vx *= 0.98;
        p.vy *= 0.98;
      }

      if (particleConfig.type === 'leaves' || particleConfig.type === 'confetti') {
        p.x += Math.sin(p.wobble) * 0.5;
      }

      p.x += p.vx;
      p.y += p.vy;

      // Wrap or respawn
      const oob = p.x < -20 || p.x > w + 20 || p.y < -20 || p.y > h + 20;
      const expired = p.life > p.maxLife;
      if (oob || expired) {
        particles[i] = createParticle(w, h, particleConfig);
        continue;
      }

      drawParticle(ctx, p, particleConfig.type);
    }

    rafRef.current = requestAnimationFrame(animate);
  }, [particleConfig]);

  useEffect(() => {
    if (prefersReducedMotion || particleConfig.type === 'none') return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = window.innerWidth + 'px';
      canvas.style.height = window.innerHeight + 'px';
    };

    resize();
    window.addEventListener('resize', resize);

    const handleMouse = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', handleMouse);

    // Init particles
    const w = window.innerWidth;
    const h = window.innerHeight;
    particlesRef.current = Array.from({ length: count }, () =>
      createParticle(w, h, particleConfig)
    );

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouse);
    };
  }, [particleConfig, count, prefersReducedMotion, animate]);

  if (prefersReducedMotion || particleConfig.type === 'none') return null;

  return (
    <canvas
      ref={canvasRef}
      data-testid="particle-canvas"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  );
}

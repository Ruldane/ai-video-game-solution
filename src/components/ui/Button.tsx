'use client';

import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

const sizeStyles = {
  sm: { padding: '8px 16px', fontSize: '13px' },
  md: { padding: '10px 24px', fontSize: '15px' },
  lg: { padding: '14px 32px', fontSize: '16px' },
};

export function Button({ variant = 'primary', size = 'md', style, disabled, children, ...props }: ButtonProps) {
  const baseStyle: React.CSSProperties = {
    border: 'none',
    cursor: disabled ? 'not-allowed' : 'pointer',
    fontFamily: 'var(--font-body)',
    fontWeight: 600,
    borderRadius: '12px',
    transition: 'all 300ms ease',
    opacity: disabled ? 0.5 : 1,
    letterSpacing: '0.5px',
    position: 'relative',
    overflow: 'hidden',
    ...sizeStyles[size],
    ...style,
  };

  const variantStyles: Record<string, React.CSSProperties> = {
    primary: {
      background: 'linear-gradient(135deg, var(--color-accent), var(--color-chat-user))',
      color: '#fff',
      boxShadow: '0 4px 15px var(--glow-color), inset 0 1px 0 rgba(255,255,255,0.1)',
    },
    secondary: {
      background: 'rgba(255,255,255,0.04)',
      color: 'var(--color-text)',
      border: '1px solid rgba(255,255,255,0.08)',
      backdropFilter: 'blur(10px)',
    },
    ghost: {
      background: 'transparent',
      color: 'var(--color-text)',
    },
  };

  return (
    <button
      disabled={disabled}
      style={{ ...baseStyle, ...variantStyles[variant] }}
      onMouseEnter={(e) => {
        if (!disabled) {
          e.currentTarget.style.transform = 'translateY(-2px) scale(1.03)';
          e.currentTarget.style.boxShadow = variant === 'primary'
            ? '0 8px 30px var(--glow-color), 0 0 60px var(--glow-color), inset 0 1px 0 rgba(255,255,255,0.15)'
            : '0 4px 20px var(--glow-color)';
        }
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0) scale(1)';
        e.currentTarget.style.boxShadow = variant === 'primary'
          ? '0 4px 15px var(--glow-color), inset 0 1px 0 rgba(255,255,255,0.1)'
          : 'none';
      }}
      {...props}
    >
      {children}
    </button>
  );
}

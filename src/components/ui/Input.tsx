'use client';

import React from 'react';

interface InputProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  onValueChange?: (value: string) => void;
}

export function Input({ style, onValueChange, onChange, ...props }: InputProps) {
  return (
    <textarea
      style={{
        background: 'var(--color-surface)',
        color: 'var(--color-text)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--border-radius)',
        padding: '10px 14px',
        fontFamily: 'var(--font-body)',
        fontSize: '15px',
        outline: 'none',
        resize: 'none',
        transition: 'border-color 150ms ease, box-shadow 150ms ease',
        width: '100%',
        ...style,
      }}
      onFocus={(e) => {
        e.currentTarget.style.borderColor = 'var(--color-accent)';
        e.currentTarget.style.boxShadow = '0 0 8px var(--glow-color)';
      }}
      onBlur={(e) => {
        e.currentTarget.style.borderColor = 'var(--color-border)';
        e.currentTarget.style.boxShadow = 'none';
      }}
      onChange={(e) => {
        onValueChange?.(e.target.value);
        onChange?.(e);
      }}
      {...props}
    />
  );
}

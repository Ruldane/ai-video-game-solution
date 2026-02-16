'use client';

import React, { useRef, useEffect } from 'react';
import { SendHorizontal, Sparkles } from 'lucide-react';
import type { ChatMode } from '@/types/chat';

interface ChatInputProps {
  onSend: (text: string) => void;
  isLoading: boolean;
  mode: ChatMode;
  error?: boolean;
}

const placeholders: Record<ChatMode, string> = {
  tips: 'Ask for tips...',
  build: 'Describe your build...',
  walkthrough: 'Where are you stuck?',
};

export function ChatInput({ onSend, isLoading, mode, error }: ChatInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [value, setValue] = React.useState('');

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = Math.min(textareaRef.current.scrollHeight, 120) + 'px';
    }
  }, [value]);

  const handleSend = () => {
    if (!value.trim() || isLoading) return;
    onSend(value);
    setValue('');
    if (textareaRef.current) textareaRef.current.style.height = 'auto';
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div style={{
      display: 'flex',
      gap: '10px',
      alignItems: 'flex-end',
      background: 'rgba(255,255,255,0.02)',
      border: '1px solid rgba(255,255,255,0.06)',
      borderRadius: '16px',
      padding: '8px',
      backdropFilter: 'blur(12px)',
      transition: 'all 300ms ease',
    }}>
      <textarea
        ref={textareaRef}
        value={value}
        onChange={e => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholders[mode]}
        rows={1}
        style={{
          flex: 1,
          padding: '10px 14px',
          background: 'transparent',
          color: 'var(--color-text)',
          border: 'none',
          borderRadius: '10px',
          outline: 'none',
          resize: 'none',
          fontSize: '15px',
          fontFamily: 'var(--font-body)',
          fontWeight: 300,
          maxHeight: '120px',
          transition: 'all 150ms ease',
          animation: error ? 'shake 0.3s ease' : 'none',
        }}
      />
      <button
        onClick={handleSend}
        disabled={isLoading || !value.trim()}
        aria-label="Send message"
        style={{
          padding: '10px',
          background: isLoading || !value.trim()
            ? 'rgba(255,255,255,0.04)'
            : 'linear-gradient(135deg, var(--color-accent), var(--color-chat-user))',
          color: isLoading || !value.trim() ? 'var(--color-text-muted)' : '#fff',
          border: 'none',
          borderRadius: '12px',
          cursor: isLoading || !value.trim() ? 'not-allowed' : 'pointer',
          display: 'flex',
          alignItems: 'center',
          transition: 'all 300ms ease',
          boxShadow: isLoading || !value.trim() ? 'none' : '0 2px 10px var(--glow-color)',
        }}
      >
        {isLoading ? <Sparkles size={20} style={{ animation: 'float 1.5s ease-in-out infinite' }} /> : <SendHorizontal size={20} />}
      </button>
    </div>
  );
}

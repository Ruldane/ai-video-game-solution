'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Copy, Check } from 'lucide-react';
import type { ChatMessage as ChatMessageType } from '@/types/chat';

interface ChatMessageProps {
  message: ChatMessageType;
}

export function ChatMessage({ message }: ChatMessageProps) {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === 'user';

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Strip metadata comments from displayed content
  const displayContent = message.content.replace(/<!--\s*\{[^}]*\}\s*-->/g, '').trim();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
      style={{
        display: 'flex',
        justifyContent: isUser ? 'flex-end' : 'flex-start',
        marginBottom: '14px',
      }}
    >
      <div
        style={{
          maxWidth: '80%',
          padding: '14px 18px',
          borderRadius: isUser ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
          background: isUser
            ? 'linear-gradient(135deg, var(--color-chat-user), var(--color-accent))'
            : 'rgba(255,255,255,0.04)',
          border: isUser ? 'none' : '1px solid rgba(255,255,255,0.06)',
          color: 'var(--color-text)',
          position: 'relative',
          backdropFilter: isUser ? 'none' : 'blur(8px)',
          boxShadow: isUser
            ? '0 4px 15px var(--glow-color)'
            : '0 2px 10px rgba(0,0,0,0.1)',
        }}
        onMouseEnter={e => {
          const btn = e.currentTarget.querySelector('[data-copy]') as HTMLElement;
          if (btn) btn.style.opacity = '1';
        }}
        onMouseLeave={e => {
          const btn = e.currentTarget.querySelector('[data-copy]') as HTMLElement;
          if (btn) btn.style.opacity = '0';
        }}
      >
        {isUser ? (
          <p style={{
            margin: 0,
            whiteSpace: 'pre-wrap',
            fontFamily: 'var(--font-body)',
            fontSize: '14px',
            lineHeight: 1.7,
            fontWeight: 400,
          }}>{displayContent}</p>
        ) : (
          <div className="markdown-content" style={{ fontSize: '14px', lineHeight: '1.7', fontFamily: 'var(--font-body)', fontWeight: 300 }}>
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                code: ({ children, className, ...props }) => {
                  const isBlock = className?.startsWith('language-');
                  if (isBlock) {
                    return (
                      <pre style={{
                        background: 'rgba(0,0,0,0.3)',
                        padding: '14px',
                        borderRadius: '10px',
                        overflowX: 'auto',
                        fontSize: '13px',
                        border: '1px solid rgba(255,255,255,0.06)',
                        margin: '8px 0',
                      }}>
                        <code className={className} {...props}>{children}</code>
                      </pre>
                    );
                  }
                  return (
                    <code style={{
                      background: 'rgba(255,255,255,0.06)',
                      padding: '2px 8px',
                      borderRadius: '6px',
                      fontSize: '13px',
                    }} {...props}>{children}</code>
                  );
                },
                table: ({ children }) => (
                  <div style={{ overflowX: 'auto' }}>
                    <table style={{ borderCollapse: 'collapse', width: '100%' }}>{children}</table>
                  </div>
                ),
                th: ({ children }) => (
                  <th style={{ border: '1px solid rgba(255,255,255,0.08)', padding: '8px', textAlign: 'left' }}>{children}</th>
                ),
                td: ({ children }) => (
                  <td style={{ border: '1px solid rgba(255,255,255,0.08)', padding: '8px' }}>{children}</td>
                ),
              }}
            >
              {displayContent}
            </ReactMarkdown>
            <button
              data-copy
              onClick={copyToClipboard}
              aria-label="Copy to clipboard"
              style={{
                position: 'absolute',
                top: '10px',
                right: '10px',
                background: 'rgba(0,0,0,0.3)',
                border: '1px solid rgba(255,255,255,0.08)',
                color: 'var(--color-text-muted)',
                cursor: 'pointer',
                padding: '6px',
                borderRadius: '8px',
                opacity: 0,
                transition: 'all 200ms ease',
                display: 'flex',
                backdropFilter: 'blur(8px)',
              }}
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
            </button>
          </div>
        )}
        <div style={{
          fontSize: '11px',
          color: isUser ? 'rgba(255,255,255,0.5)' : 'var(--color-text-muted)',
          marginTop: '8px',
          fontFamily: 'var(--font-body)',
          fontWeight: 300,
        }}>
          {new Date(message.timestamp).toLocaleTimeString()}
        </div>
      </div>
    </motion.div>
  );
}

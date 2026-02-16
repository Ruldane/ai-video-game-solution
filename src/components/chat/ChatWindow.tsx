'use client';

import React, { useEffect, useRef } from 'react';
import { RefreshCw, Download, Sparkles, Wand2 } from 'lucide-react';
import { useChat } from '@/hooks/useChat';
import { useTheme } from '@/hooks/useTheme';
import { useGameDetection } from '@/hooks/useGameDetection';
import { ChatMessage } from './ChatMessage';
import { ChatInput } from './ChatInput';
import { TypingIndicator } from './TypingIndicator';
import { ModeSelector } from './ModeSelector';
import { FeedbackButtons } from './FeedbackButtons';
import { Skeleton } from '@/components/ui/Skeleton';

interface ChatWindowProps {
  gameSlug?: string;
}

export function ChatWindow({ gameSlug }: ChatWindowProps) {
  const { messages, sendMessage, isLoading, mode, setMode, retry, clearHistory } = useChat(gameSlug);
  const { currentTheme } = useTheme();
  const { detectFromMessage } = useGameDetection();
  const bottomRef = useRef<HTMLDivElement>(null);
  const [initialLoad, setInitialLoad] = React.useState(true);

  useEffect(() => {
    setInitialLoad(false);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Detect game from latest AI message
  useEffect(() => {
    const lastAI = [...messages].reverse().find(m => m.role === 'ai');
    if (lastAI && lastAI.content) {
      detectFromMessage(lastAI.content);
    }
  }, [messages, detectFromMessage]);

  const exportChat = () => {
    if (messages.length === 0) return;
    const md = `# GameGuide AI Chat - ${currentTheme.gameName}\n\n` +
      messages.map(m => `**${m.role === 'user' ? 'User' : 'AI'}:** ${m.content}\n`).join('\n');
    const blob = new Blob([md], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const date = new Date().toISOString().split('T')[0];
    a.download = `gameguide-${gameSlug || 'default'}-${date}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      height: 'calc(100vh - 60px)',
      maxWidth: '800px',
      margin: '0 auto',
      width: '100%',
      padding: '0 16px',
    }}>
      {/* Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '14px 0',
      }}>
        <ModeSelector mode={mode} onModeChange={setMode} />
        <button
          onClick={exportChat}
          disabled={messages.length === 0}
          aria-label="Export chat"
          style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.06)',
            color: 'var(--color-text-muted)',
            cursor: messages.length === 0 ? 'not-allowed' : 'pointer',
            padding: '8px',
            opacity: messages.length === 0 ? 0.3 : 0.7,
            display: 'flex',
            borderRadius: '10px',
            transition: 'all 200ms ease',
          }}
        >
          <Download size={18} />
        </button>
      </div>

      {/* Messages */}
      <div
        role="log"
        aria-live="polite"
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: '12px 0',
        }}
      >
        {initialLoad ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', padding: '20px 0' }}>
            <Skeleton width="60%" height="40px" />
            <Skeleton width="80%" height="60px" />
            <Skeleton width="40%" height="40px" />
          </div>
        ) : messages.length === 0 ? (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100%',
            textAlign: 'center',
            gap: '16px',
          }}>
            {/* Magical orb icon */}
            <div style={{
              width: '72px',
              height: '72px',
              borderRadius: '50%',
              background: 'radial-gradient(circle at 30% 30%, var(--color-accent), var(--glow-color))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 40px var(--glow-color)',
              animation: 'float 4s ease-in-out infinite',
            }}>
              <Wand2 size={28} color="#fff" />
            </div>

            <h2 style={{
              fontFamily: 'var(--font-heading)',
              color: 'var(--color-text)',
              margin: 0,
              fontSize: '22px',
              letterSpacing: '1px',
            }}>
              Welcome to {currentTheme.gameName}
            </h2>
            <p style={{
              maxWidth: '400px',
              color: 'var(--color-text-muted)',
              fontFamily: 'var(--font-body)',
              fontWeight: 300,
              lineHeight: 1.6,
            }}>
              Ask me anything! Try:
            </p>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              color: 'var(--color-text-muted)',
              fontFamily: 'var(--font-body)',
              fontWeight: 300,
              fontSize: '14px',
            }}>
              {mode === 'tips' && (
                <div style={{
                  padding: '8px 16px',
                  borderRadius: '10px',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.06)',
                }}>
                  <Sparkles size={12} style={{ display: 'inline', marginRight: '6px', color: 'var(--color-accent)' }} />
                  &quot;What are some beginner tips?&quot;
                </div>
              )}
              {mode === 'build' && (
                <div style={{
                  padding: '8px 16px',
                  borderRadius: '10px',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.06)',
                }}>
                  <Sparkles size={12} style={{ display: 'inline', marginRight: '6px', color: 'var(--color-accent)' }} />
                  &quot;What&apos;s the best build for...?&quot;
                </div>
              )}
              {mode === 'walkthrough' && (
                <div style={{
                  padding: '8px 16px',
                  borderRadius: '10px',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.06)',
                }}>
                  <Sparkles size={12} style={{ display: 'inline', marginRight: '6px', color: 'var(--color-accent)' }} />
                  &quot;I&apos;m stuck at...&quot;
                </div>
              )}
            </div>
          </div>
        ) : (
          messages.map((msg, i) => (
            <div key={msg.id}>
              <ChatMessage message={msg} />
              {msg.role === 'ai' && msg.content && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', paddingLeft: '16px', marginBottom: '8px' }}>
                  <FeedbackButtons messageId={msg.id} gameSlug={gameSlug} />
                  {i === messages.length - 1 && (
                    <button
                      onClick={retry}
                      disabled={isLoading}
                      aria-label="Retry"
                      style={{
                        background: 'transparent',
                        border: 'none',
                        color: 'var(--color-text-muted)',
                        cursor: isLoading ? 'not-allowed' : 'pointer',
                        padding: '4px',
                        opacity: isLoading ? 0.3 : 0.5,
                        display: 'flex',
                        transition: 'opacity 200ms',
                      }}
                    >
                      <RefreshCw size={14} />
                    </button>
                  )}
                </div>
              )}
            </div>
          ))
        )}
        {isLoading && messages.length > 0 && messages[messages.length - 1]?.role === 'user' && (
          <TypingIndicator />
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div style={{ padding: '12px 0 20px' }}>
        <ChatInput onSend={sendMessage} isLoading={isLoading} mode={mode} />
      </div>
    </div>
  );
}

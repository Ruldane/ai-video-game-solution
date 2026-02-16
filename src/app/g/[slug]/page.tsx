'use client';

import React, { useEffect } from 'react';
import { useParams } from 'next/navigation';
import { ChatWindow } from '@/components/chat/ChatWindow';
import { useTheme } from '@/hooks/useTheme';
import { getTheme } from '@/themes';

export default function GamePage() {
  const params = useParams();
  const slug = params.slug as string;
  const { setTheme } = useTheme();

  useEffect(() => {
    if (slug) setTheme(slug);
  }, [slug, setTheme]);

  const theme = getTheme(slug);
  const isUnknown = theme.id === 'default' && slug !== 'default';

  return (
    <div>
      {isUnknown && (
        <div style={{
          textAlign: 'center',
          padding: '8px',
          background: 'var(--color-surface)',
          color: 'var(--color-text-muted)',
          fontSize: '13px',
          borderBottom: '1px solid var(--color-border)',
        }}>
          Game not found, using default theme
        </div>
      )}
      <ChatWindow gameSlug={slug} />
    </div>
  );
}

'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { useTheme } from '@/hooks/useTheme';
import { getTheme } from '@/themes';

export function useGameDetection() {
  const { currentTheme, setTheme } = useTheme();
  const [detectedGame, setDetectedGame] = useState<string | null>(null);
  const overrideRef = useRef(false);

  const detectFromMessage = useCallback((content: string) => {
    if (overrideRef.current) return;

    const match = content.match(/<!--\s*(\{[^}]*"game_slug"\s*:\s*"[^"]+"\s*[^}]*\})\s*-->/);
    if (match) {
      try {
        const parsed = JSON.parse(match[1]);
        const slug = parsed.game_slug;
        if (slug && slug !== currentTheme.id) {
          const theme = getTheme(slug);
          if (theme.id !== 'default' || slug === 'default') {
            setDetectedGame(slug);
            setTheme(slug);
          }
        }
      } catch { /* ignore parse errors */ }
    }
  }, [currentTheme.id, setTheme]);

  const override = useCallback((slug: string) => {
    overrideRef.current = true;
    setDetectedGame(slug);
    setTheme(slug);
  }, [setTheme]);

  return { detectedGame, detectFromMessage, override };
}

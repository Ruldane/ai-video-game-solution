'use client';

import React, { createContext, useState, useEffect, useCallback } from 'react';
import type { GameTheme } from '@/types/theme';
import { themes, getTheme } from '@/themes';

interface ThemeContextValue {
  currentTheme: GameTheme;
  setTheme: (slug: string) => void;
  isTransitioning: boolean;
}

export const ThemeContext = createContext<ThemeContextValue | null>(null);

function applyThemeToDOM(theme: GameTheme) {
  const root = document.documentElement;
  root.style.setProperty('--color-primary', theme.colors.primary);
  root.style.setProperty('--color-secondary', theme.colors.secondary);
  root.style.setProperty('--color-accent', theme.colors.accent);
  root.style.setProperty('--color-background', theme.colors.background);
  root.style.setProperty('--color-surface', theme.colors.surface);
  root.style.setProperty('--color-text', theme.colors.text);
  root.style.setProperty('--color-text-muted', theme.colors.textMuted);
  root.style.setProperty('--color-border', theme.colors.border);
  root.style.setProperty('--color-chat-user', theme.colors.chatBubbleUser);
  root.style.setProperty('--color-chat-ai', theme.colors.chatBubbleAI);
  root.style.setProperty('--font-heading', theme.fonts.heading);
  root.style.setProperty('--font-body', theme.fonts.body);
  root.style.setProperty('--border-radius', theme.ui.borderRadius);
  root.style.setProperty('--glow-color', theme.ui.glowColor);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [currentTheme, setCurrentTheme] = useState<GameTheme>(themes['default']);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const savedSlug = localStorage.getItem('gameguide-theme');
    if (savedSlug) {
      const theme = getTheme(savedSlug);
      setCurrentTheme(theme);
      applyThemeToDOM(theme);
    }
  }, []);

  const setTheme = useCallback((slug: string) => {
    const theme = getTheme(slug);
    setIsTransitioning(true);
    applyThemeToDOM(theme);
    setCurrentTheme(theme);
    localStorage.setItem('gameguide-theme', slug);

    setTimeout(() => {
      setIsTransitioning(false);
    }, theme.transitions.duration);
  }, []);

  return (
    <ThemeContext.Provider value={{ currentTheme, setTheme, isTransitioning }}>
      {children}
    </ThemeContext.Provider>
  );
}

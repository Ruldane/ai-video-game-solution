'use client';

import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Modal } from '@/components/ui/Modal';
import { Badge } from '@/components/ui/Badge';
import { useTheme } from '@/hooks/useTheme';
import { getAllGames } from '@/themes';
import { Search, Sparkles } from 'lucide-react';

const GENRES = ['All', 'RPG', 'FPS', 'Platformer', 'Strategy', 'Survival', 'MOBA', 'Simulation', 'Action Adventure', 'Battle Royale', 'Roguelike', 'MMORPG', 'JRPG', 'Metroidvania'];

interface GameSelectorProps {
  isOpen: boolean;
  onClose: () => void;
}

export function GameSelector({ isOpen, onClose }: GameSelectorProps) {
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('All');
  const [highlightIndex, setHighlightIndex] = useState(0);
  const { setTheme } = useTheme();
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const games = useMemo(() => getAllGames(), []);

  const recent = useMemo(() => {
    try {
      const stored = localStorage.getItem('gameguide-recent-games');
      return stored ? (JSON.parse(stored) as string[]).slice(0, 5) : [];
    } catch { return []; }
  }, [isOpen]);

  const filtered = useMemo(() => {
    let list = games;
    if (genre !== 'All') {
      list = list.filter(g => g.genre === genre);
    }
    if (search) {
      const q = search.toLowerCase();
      list = list.filter(g => g.name.toLowerCase().includes(q) || g.genre.toLowerCase().includes(q));
    }
    return list;
  }, [games, genre, search]);

  const recentGames = useMemo(() =>
    recent.map(slug => games.find(g => g.slug === slug)).filter(Boolean),
    [recent, games]
  );

  useEffect(() => {
    setHighlightIndex(0);
  }, [search, genre]);

  useEffect(() => {
    if (isOpen) {
      setSearch('');
      setGenre('All');
    }
  }, [isOpen]);

  const selectGame = useCallback((slug: string) => {
    setTheme(slug);
    try {
      const stored = localStorage.getItem('gameguide-recent-games');
      const arr = stored ? (JSON.parse(stored) as string[]).filter(s => s !== slug) : [];
      arr.unshift(slug);
      localStorage.setItem('gameguide-recent-games', JSON.stringify(arr.slice(0, 5)));
    } catch { /* ignore */ }
    onClose();
  }, [setTheme, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const handle = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setHighlightIndex(i => Math.min(i + 1, filtered.length - 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setHighlightIndex(i => Math.max(i - 1, 0));
      } else if (e.key === 'Enter' && filtered[highlightIndex]) {
        e.preventDefault();
        selectGame(filtered[highlightIndex].slug);
      }
    };
    window.addEventListener('keydown', handle);
    return () => window.removeEventListener('keydown', handle);
  }, [isOpen, filtered, highlightIndex, selectGame]);

  useEffect(() => {
    if (listRef.current) {
      const item = listRef.current.children[highlightIndex] as HTMLElement;
      item?.scrollIntoView({ block: 'nearest' });
    }
  }, [highlightIndex]);

  return (
    <Modal isOpen={isOpen} onClose={onClose} ariaLabel="Game selector">
      {/* Search header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        marginBottom: '16px',
      }}>
        <Sparkles size={18} style={{ color: 'var(--color-accent)', flexShrink: 0 }} />
        <h2 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: '16px',
          color: 'var(--color-text)',
          margin: 0,
          letterSpacing: '1px',
        }}>
          Select Game
        </h2>
      </div>

      {/* Search input */}
      <div style={{
        position: 'relative',
        marginBottom: '14px',
      }}>
        <Search size={16} style={{
          position: 'absolute',
          left: '14px',
          top: '50%',
          transform: 'translateY(-50%)',
          color: 'var(--color-text-muted)',
          pointerEvents: 'none',
        }} />
        <input
          ref={inputRef}
          type="text"
          placeholder="Search games..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{
            width: '100%',
            padding: '12px 14px 12px 40px',
            background: 'rgba(0,0,0,0.3)',
            color: 'var(--color-text)',
            border: '1px solid rgba(255,255,255,0.06)',
            borderRadius: '12px',
            outline: 'none',
            fontSize: '14px',
            fontFamily: 'var(--font-body)',
            fontWeight: 300,
            transition: 'all 200ms ease',
          }}
          onFocus={e => {
            e.currentTarget.style.borderColor = 'var(--color-accent)';
            e.currentTarget.style.boxShadow = '0 0 15px var(--glow-color)';
          }}
          onBlur={e => {
            e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)';
            e.currentTarget.style.boxShadow = 'none';
          }}
        />
      </div>

      {/* Genre filters */}
      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '14px' }}>
        {GENRES.map(g => (
          <button
            key={g}
            onClick={() => setGenre(g)}
            style={{
              padding: '5px 12px',
              borderRadius: '9999px',
              border: genre === g ? '1px solid var(--color-accent)' : '1px solid rgba(255,255,255,0.06)',
              cursor: 'pointer',
              fontSize: '12px',
              fontWeight: 500,
              fontFamily: 'var(--font-body)',
              background: genre === g ? 'linear-gradient(135deg, var(--color-accent), var(--color-chat-user))' : 'rgba(255,255,255,0.03)',
              color: genre === g ? '#fff' : 'var(--color-text-muted)',
              transition: 'all 200ms ease',
            }}
          >
            {g}
          </button>
        ))}
      </div>

      {/* Recent games */}
      {!search && recentGames.length > 0 && (
        <div style={{ marginBottom: '14px' }}>
          <div style={{
            fontSize: '11px',
            color: 'var(--color-text-muted)',
            marginBottom: '8px',
            fontFamily: 'var(--font-body)',
            fontWeight: 500,
            letterSpacing: '1px',
            textTransform: 'uppercase',
          }}>Recent</div>
          {recentGames.map((game) => game && (
            <button
              key={game.slug}
              onClick={() => selectGame(game.slug)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                width: '100%',
                padding: '10px 14px',
                background: 'transparent',
                border: 'none',
                color: 'var(--color-text)',
                cursor: 'pointer',
                textAlign: 'left',
                borderRadius: '10px',
                fontSize: '14px',
                fontFamily: 'var(--font-body)',
                fontWeight: 400,
                transition: 'all 150ms ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.04)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'transparent';
              }}
            >
              {game.name} <Badge>{game.genre}</Badge>
            </button>
          ))}
        </div>
      )}

      {/* Game list */}
      <div ref={listRef} style={{ maxHeight: '300px', overflowY: 'auto' }}>
        {filtered.map((game, i) => (
          <motion.button
            key={game.slug}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03 }}
            onClick={() => selectGame(game.slug)}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              width: '100%',
              padding: '12px 14px',
              background: i === highlightIndex ? 'rgba(255,255,255,0.06)' : 'transparent',
              border: i === highlightIndex ? '1px solid rgba(255,255,255,0.08)' : '1px solid transparent',
              color: 'var(--color-text)',
              cursor: 'pointer',
              textAlign: 'left',
              borderRadius: '10px',
              fontSize: '14px',
              fontFamily: 'var(--font-body)',
              fontWeight: 400,
              transition: 'all 100ms ease',
              boxShadow: i === highlightIndex ? '0 0 15px var(--glow-color)' : 'none',
            }}
            onMouseEnter={() => setHighlightIndex(i)}
          >
            <span>{game.name}</span>
            <Badge>{game.genre}</Badge>
          </motion.button>
        ))}
        {filtered.length === 0 && (
          <div style={{
            padding: '24px',
            textAlign: 'center',
            color: 'var(--color-text-muted)',
            fontFamily: 'var(--font-body)',
            fontWeight: 300,
          }}>
            No games found
          </div>
        )}
      </div>
    </Modal>
  );
}

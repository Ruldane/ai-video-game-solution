import { describe, it, expect } from 'vitest';
import { getTheme, getAllGames, themes } from '@/themes';

describe('getTheme', () => {
  it('returns correct theme for known slug', () => {
    const theme = getTheme('dark-souls');
    expect(theme.id).toBe('dark-souls');
    expect(theme.gameName).toBe('Dark Souls');
    expect(theme.colors.accent).toBe('#E94560');
  });

  it('returns default theme for unknown slug', () => {
    const theme = getTheme('nonexistent-game');
    expect(theme.id).toBe('default');
    expect(theme.gameName).toBe('GameGuide AI');
  });

  it('returns default theme for "default" slug', () => {
    const theme = getTheme('default');
    expect(theme.id).toBe('default');
    expect(theme.colors.background).toBe('#0A0A1A');
  });
});

describe('getAllGames', () => {
  it('returns array with 18 games (excludes default)', () => {
    const games = getAllGames();
    expect(games).toHaveLength(18);
  });

  it('each game has required fields', () => {
    const games = getAllGames();
    for (const game of games) {
      expect(game).toHaveProperty('id');
      expect(game).toHaveProperty('name');
      expect(game).toHaveProperty('slug');
      expect(game).toHaveProperty('genre');
      expect(game).toHaveProperty('tags');
      expect(Array.isArray(game.tags)).toBe(true);
    }
  });

  it('does not include default theme', () => {
    const games = getAllGames();
    expect(games.find(g => g.slug === 'default')).toBeUndefined();
  });
});

describe('themes registry', () => {
  it('has 19 themes total including default', () => {
    expect(Object.keys(themes)).toHaveLength(19);
  });

  it('all themes conform to expected structure', () => {
    for (const [slug, theme] of Object.entries(themes)) {
      expect(theme.id).toBeTruthy();
      expect(theme.gameName).toBeTruthy();
      expect(theme.colors).toHaveProperty('accent');
      expect(theme.colors).toHaveProperty('background');
      expect(theme.particles).toHaveProperty('type');
      expect(theme.metadata).toHaveProperty('genre');
    }
  });
});

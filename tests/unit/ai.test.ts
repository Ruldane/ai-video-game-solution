import { describe, it, expect } from 'vitest';
import { buildSystemPrompt } from '@/lib/ai';

describe('buildSystemPrompt', () => {
  it('includes base prompt instructions', () => {
    const prompt = buildSystemPrompt({
      gameName: 'Dark Souls',
      genre: 'Action RPG',
      mode: 'tips',
    });
    expect(prompt).toContain('gaming assistant');
    expect(prompt).toContain('language');
  });

  it('includes game context (Layer 2)', () => {
    const prompt = buildSystemPrompt({
      gameName: 'Dark Souls',
      genre: 'Action RPG',
      mode: 'tips',
    });
    expect(prompt).toContain('Dark Souls');
    expect(prompt).toContain('Action RPG');
  });

  it('includes tips mode instructions', () => {
    const prompt = buildSystemPrompt({
      gameName: 'Test Game',
      genre: 'RPG',
      mode: 'tips',
    });
    expect(prompt.toLowerCase()).toContain('tip');
  });

  it('includes build mode instructions', () => {
    const prompt = buildSystemPrompt({
      gameName: 'Test Game',
      genre: 'RPG',
      mode: 'build',
    });
    expect(prompt.toLowerCase()).toContain('build');
  });

  it('includes walkthrough mode instructions', () => {
    const prompt = buildSystemPrompt({
      gameName: 'Test Game',
      genre: 'RPG',
      mode: 'walkthrough',
    });
    expect(prompt.toLowerCase()).toContain('walkthrough');
  });

  it('includes RAG context when provided (Layer 4)', () => {
    const prompt = buildSystemPrompt({
      gameName: 'Dark Souls',
      genre: 'Action RPG',
      mode: 'tips',
      ragContext: 'Some wiki content about bonfires',
    });
    expect(prompt).toContain('Some wiki content about bonfires');
    expect(prompt).toContain('REFERENCE');
  });

  it('omits RAG section when no context provided', () => {
    const prompt = buildSystemPrompt({
      gameName: 'Dark Souls',
      genre: 'Action RPG',
      mode: 'tips',
    });
    expect(prompt).not.toContain('REFERENCE MATERIAL');
  });

  it('includes game_slug metadata instruction', () => {
    const prompt = buildSystemPrompt({
      gameName: 'Dark Souls',
      genre: 'Action RPG',
      mode: 'tips',
    });
    expect(prompt).toContain('game_slug');
  });
});

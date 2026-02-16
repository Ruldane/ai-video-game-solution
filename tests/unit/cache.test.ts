import { describe, it, expect, beforeEach } from 'vitest';
import { getCached, setCached } from '@/lib/cache';

describe('cache', () => {
  beforeEach(() => {
    // Reset the in-memory cache between tests by setting expired entries
    // The cache module uses module-level state, so we work around it
  });

  it('stores and retrieves values', async () => {
    await setCached('test-key-1', { foo: 'bar' }, 60);
    const result = await getCached<{ foo: string }>('test-key-1');
    expect(result).toEqual({ foo: 'bar' });
  });

  it('returns null for non-existent keys', async () => {
    const result = await getCached('nonexistent-key');
    expect(result).toBeNull();
  });

  it('returns null for expired entries', async () => {
    await setCached('expired-key', 'value', 0);
    // TTL of 0 means it expires immediately
    await new Promise(r => setTimeout(r, 10));
    const result = await getCached('expired-key');
    expect(result).toBeNull();
  });

  it('handles various data types', async () => {
    await setCached('string-key', 'hello', 60);
    await setCached('number-key', 42, 60);
    await setCached('array-key', [1, 2, 3], 60);

    expect(await getCached('string-key')).toBe('hello');
    expect(await getCached('number-key')).toBe(42);
    expect(await getCached('array-key')).toEqual([1, 2, 3]);
  });
});

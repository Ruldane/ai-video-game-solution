interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

const memoryCache = new Map<string, CacheEntry<unknown>>();
const MAX_ENTRIES = 100;

function evictIfNeeded() {
  if (memoryCache.size >= MAX_ENTRIES) {
    const oldestKey = memoryCache.keys().next().value;
    if (oldestKey) memoryCache.delete(oldestKey);
  }
}

export async function getCached<T>(key: string): Promise<T | null> {
  // Memory cache
  const entry = memoryCache.get(key) as CacheEntry<T> | undefined;
  if (entry) {
    if (Date.now() < entry.expiresAt) return entry.value;
    memoryCache.delete(key);
  }

  // Vercel KV
  const kvUrl = process.env.KV_REST_API_URL;
  const kvToken = process.env.KV_REST_API_TOKEN;
  if (kvUrl && kvToken) {
    try {
      const res = await fetch(`${kvUrl}/get/${encodeURIComponent(key)}`, {
        headers: { Authorization: `Bearer ${kvToken}` },
      });
      if (res.ok) {
        const data = await res.json();
        if (data.result) {
          const parsed = JSON.parse(data.result) as T;
          return parsed;
        }
      }
    } catch {
      // fallback to memory only
    }
  }

  return null;
}

export async function setCached<T>(key: string, value: T, ttlSeconds: number): Promise<void> {
  evictIfNeeded();
  memoryCache.set(key, { value, expiresAt: Date.now() + ttlSeconds * 1000 });

  const kvUrl = process.env.KV_REST_API_URL;
  const kvToken = process.env.KV_REST_API_TOKEN;
  if (kvUrl && kvToken) {
    try {
      await fetch(`${kvUrl}/set/${encodeURIComponent(key)}`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${kvToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ value: JSON.stringify(value), EX: ttlSeconds }),
      });
    } catch {
      // ignore KV write failures
    }
  }
}

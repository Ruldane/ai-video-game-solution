import type { SearchResult } from '@/types/search';
import { getTheme } from '@/themes';

export async function searchWeb(query: string, gameSlug?: string): Promise<SearchResult[]> {
  const apiKey = process.env.SERPER_API_KEY;
  if (!apiKey) return searchWebFallback(query, gameSlug);

  const gameName = gameSlug ? getTheme(gameSlug).gameName : '';
  const fullQuery = gameName && gameName !== 'GameGuide AI' ? `${gameName} ${query}` : query;

  try {
    const response = await fetch('https://google.serper.dev/search', {
      method: 'POST',
      headers: {
        'X-API-KEY': apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ q: fullQuery, num: 5 }),
    });

    if (!response.ok) {
      console.error('Serper API error:', response.status);
      return searchWebFallback(query, gameSlug);
    }

    const data = await response.json();
    const organic = data.organic || [];
    return organic.slice(0, 5).map((r: { title: string; link: string; snippet: string }) => ({
      title: r.title,
      url: r.link,
      snippet: r.snippet,
    }));
  } catch (err) {
    console.error('Serper search error:', err);
    return searchWebFallback(query, gameSlug);
  }
}

export async function searchWebFallback(query: string, gameSlug?: string): Promise<SearchResult[]> {
  const apiKey = process.env.TAVILY_API_KEY;
  if (!apiKey) return [];

  const gameName = gameSlug ? getTheme(gameSlug).gameName : '';
  const fullQuery = gameName && gameName !== 'GameGuide AI' ? `${gameName} ${query}` : query;

  try {
    const response = await fetch('https://api.tavily.com/search', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        api_key: apiKey,
        query: fullQuery,
        max_results: 5,
      }),
    });

    if (!response.ok) return [];

    const data = await response.json();
    return (data.results || []).slice(0, 5).map((r: { title: string; url: string; content: string }) => ({
      title: r.title,
      url: r.url,
      snippet: r.content?.slice(0, 200) || '',
      content: r.content,
    }));
  } catch (err) {
    console.error('Tavily search error:', err);
    return [];
  }
}

import { NextRequest, NextResponse } from 'next/server';
import { searchWeb } from '@/lib/search';
import { scrapeWikiPage } from '@/lib/scraper';
import { getCached, setCached } from '@/lib/cache';
import { checkRateLimit, getClientIP } from '@/lib/rateLimit';

export async function POST(request: NextRequest) {
  const ip = getClientIP(request);
  if (!checkRateLimit(ip, 10)) {
    return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const { query, gameSlug } = body;
  if (!query || typeof query !== 'string') {
    return NextResponse.json({ error: 'Query is required' }, { status: 400 });
  }

  const cacheKey = `rag:${gameSlug || 'default'}:${query.slice(0, 100)}`;

  try {
    const cached = await getCached<{ context: string; sources: Array<{ title: string; url: string }> }>(cacheKey);
    if (cached) return NextResponse.json(cached);

    const results = await searchWeb(query, gameSlug);
    let context = results.map(r => `${r.title}: ${r.snippet}`).join('\n\n');

    const wikiResults = results
      .filter(r => r.url.includes('fandom.com') || r.url.includes('wiki'))
      .slice(0, 2);

    for (const wr of wikiResults) {
      const scraped = await scrapeWikiPage(wr.url);
      if (scraped) {
        context += `\n\nFrom ${wr.title}:\n${scraped.slice(0, 3000)}`;
        await setCached(`wiki:${wr.url}`, scraped, 86400);
      }
    }

    const sources = results.map(r => ({ title: r.title, url: r.url }));
    const result = { context, sources };

    if (context) await setCached(cacheKey, result, 3600);

    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ context: '', sources: [] });
  }
}

import { NextRequest, NextResponse } from 'next/server';
import { streamAIResponse, buildSystemPrompt } from '@/lib/ai';
import { searchWeb } from '@/lib/search';
import { scrapeWikiPage } from '@/lib/scraper';
import { getCached, setCached } from '@/lib/cache';
import { getTheme } from '@/themes';
import { checkRateLimit, getClientIP } from '@/lib/rateLimit';
import type { ChatMode } from '@/types/chat';

function sanitize(input: string): string {
  return input.replace(/<[^>]*>/g, '').slice(0, 2000);
}

export async function POST(request: NextRequest) {
  const ip = getClientIP(request);
  if (!checkRateLimit(ip, 20)) {
    return NextResponse.json({ error: 'Too many requests. Please wait a moment.' }, { status: 429 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const { message, gameSlug, mode, history } = body;

  if (!message || typeof message !== 'string' || message.trim().length === 0) {
    return NextResponse.json({ error: 'Message is required' }, { status: 400 });
  }

  const cleanMessage = sanitize(message);
  const theme = gameSlug ? getTheme(gameSlug) : getTheme('default');
  const chatMode = (mode as ChatMode) || 'tips';

  // RAG: fetch context
  let ragContext = '';
  try {
    const cacheKey = `rag:${gameSlug || 'default'}:${cleanMessage.slice(0, 100)}`;
    const cached = await getCached<string>(cacheKey);

    if (cached) {
      ragContext = cached;
    } else {
      const results = await searchWeb(cleanMessage, gameSlug);
      let context = results.map(r => `${r.title}: ${r.snippet}`).join('\n\n');

      // Scrape top wiki results
      const wikiResults = results
        .filter(r => r.url.includes('fandom.com') || r.url.includes('wiki'))
        .slice(0, 2);
      for (const wr of wikiResults) {
        const scraped = await scrapeWikiPage(wr.url);
        if (scraped) {
          context += `\n\nFrom ${wr.title} (${wr.url}):\n${scraped.slice(0, 3000)}`;
        }
      }

      if (context) {
        const sources = results.map(r => `- ${r.title}: ${r.url}`).join('\n');
        ragContext = `${context}\n\nSources:\n${sources}`;
        await setCached(cacheKey, ragContext, 3600);
      }
    }
  } catch {
    // RAG failure is non-fatal
  }

  const systemPrompt = buildSystemPrompt({
    gameName: theme.gameName,
    genre: theme.metadata.genre,
    mode: chatMode,
    ragContext: ragContext || undefined,
  });

  const messages = [
    ...(Array.isArray(history) ? history.slice(-10) : []),
    { role: 'user', content: cleanMessage },
  ];

  const stream = await streamAIResponse({ messages, systemPrompt, mode: chatMode });

  return new Response(stream as unknown as ReadableStream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      Connection: 'keep-alive',
    },
  });
}

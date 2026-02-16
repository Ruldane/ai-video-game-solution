import { NextRequest, NextResponse } from 'next/server';
import { checkRateLimit, getClientIP } from '@/lib/rateLimit';

export async function POST(request: NextRequest) {
  const ip = getClientIP(request);
  if (!checkRateLimit(ip, 60)) {
    return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const { messageId, rating, gameSlug, mode } = body;

  if (!rating || (rating !== 'up' && rating !== 'down')) {
    return NextResponse.json({ error: 'Rating must be "up" or "down"' }, { status: 400 });
  }

  console.log(JSON.stringify({
    type: 'feedback',
    messageId,
    rating,
    gameSlug,
    mode,
    timestamp: new Date().toISOString(),
  }));

  return NextResponse.json({ success: true });
}

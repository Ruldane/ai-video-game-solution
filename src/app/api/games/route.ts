import { NextResponse } from 'next/server';
import { getAllGames } from '@/themes';

export async function GET() {
  const games = getAllGames();
  return NextResponse.json(games, {
    headers: {
      'Cache-Control': 'public, s-maxage=86400, stale-while-revalidate=43200',
    },
  });
}

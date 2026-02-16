import type { GameTheme } from '@/types/theme';
import type { Game } from '@/types/game';

import defaultTheme from './default.json';
import darkSouls from './dark-souls.json';
import zelda from './zelda.json';
import cyberpunk2077 from './cyberpunk-2077.json';
import minecraft from './minecraft.json';
import hollowKnight from './hollow-knight.json';
import stardewValley from './stardew-valley.json';
import godOfWar from './god-of-war.json';
import finalFantasyXiv from './final-fantasy-xiv.json';
import fortnite from './fortnite.json';
import skyrim from './skyrim.json';
import rimworld from './rimworld.json';
import hades from './hades.json';
import pokemon from './pokemon.json';
import gtaV from './gta-v.json';
import valorant from './valorant.json';
import leagueOfLegends from './league-of-legends.json';
import animalCrossing from './animal-crossing.json';
import persona5 from './persona-5.json';

export const themes: Record<string, GameTheme> = {
  'default': defaultTheme as GameTheme,
  'dark-souls': darkSouls as GameTheme,
  'zelda': zelda as GameTheme,
  'cyberpunk-2077': cyberpunk2077 as GameTheme,
  'minecraft': minecraft as GameTheme,
  'hollow-knight': hollowKnight as GameTheme,
  'stardew-valley': stardewValley as GameTheme,
  'god-of-war': godOfWar as GameTheme,
  'final-fantasy-xiv': finalFantasyXiv as GameTheme,
  'fortnite': fortnite as GameTheme,
  'skyrim': skyrim as GameTheme,
  'rimworld': rimworld as GameTheme,
  'hades': hades as GameTheme,
  'pokemon': pokemon as GameTheme,
  'gta-v': gtaV as GameTheme,
  'valorant': valorant as GameTheme,
  'league-of-legends': leagueOfLegends as GameTheme,
  'animal-crossing': animalCrossing as GameTheme,
  'persona-5': persona5 as GameTheme,
};

export function getTheme(slug: string): GameTheme {
  return themes[slug] || themes['default'];
}

export function getAllGames(): Game[] {
  return Object.entries(themes)
    .filter(([key]) => key !== 'default')
    .map(([slug, theme]) => ({
      id: theme.id,
      name: theme.gameName,
      slug,
      genre: theme.metadata.genre,
      tags: theme.metadata.tags,
      themeId: theme.id,
    }));
}

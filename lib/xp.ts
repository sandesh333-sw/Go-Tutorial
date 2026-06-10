/**
 * XP & level math.
 *
 * Each level requires progressively more XP. The cumulative XP required to
 * *reach* a given level L is: 100 * (L - 1) * L / 2  (a triangular curve).
 * Level 1 starts at 0 XP.
 */

export function xpForLevel(level: number): number {
  if (level <= 1) return 0;
  return Math.round((100 * (level - 1) * level) / 2);
}

export function levelFromXp(xp: number): number {
  let level = 1;
  while (xpForLevel(level + 1) <= xp) {
    level++;
  }
  return level;
}

export interface LevelInfo {
  level: number;
  currentLevelXp: number;
  nextLevelXp: number;
  xpIntoLevel: number;
  xpForThisLevel: number;
  progress: number; // 0-1
}

export function getLevelInfo(xp: number): LevelInfo {
  const level = levelFromXp(xp);
  const currentLevelXp = xpForLevel(level);
  const nextLevelXp = xpForLevel(level + 1);
  const xpIntoLevel = xp - currentLevelXp;
  const xpForThisLevel = nextLevelXp - currentLevelXp;
  return {
    level,
    currentLevelXp,
    nextLevelXp,
    xpIntoLevel,
    xpForThisLevel,
    progress: xpForThisLevel > 0 ? xpIntoLevel / xpForThisLevel : 1,
  };
}

const RANK_TITLES: { min: number; title: string }[] = [
  { min: 1, title: "Gopher Hatchling" },
  { min: 3, title: "Syntax Scout" },
  { min: 5, title: "Function Forager" },
  { min: 8, title: "Slice Specialist" },
  { min: 12, title: "Struct Architect" },
  { min: 16, title: "Interface Initiate" },
  { min: 20, title: "Concurrency Conjurer" },
  { min: 26, title: "Goroutine Guru" },
  { min: 32, title: "Channel Master" },
  { min: 40, title: "Go Grandmaster" },
];

export function rankTitle(level: number): string {
  let title = RANK_TITLES[0].title;
  for (const r of RANK_TITLES) {
    if (level >= r.min) title = r.title;
  }
  return title;
}

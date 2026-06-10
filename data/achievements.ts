import type { Achievement } from "@/types";

/**
 * Achievements unlock by comparing a metric against `threshold`:
 *  - progress  → lessons completed
 *  - mastery   → modules fully completed
 *  - streak    → longest streak (days)
 *  - challenge → coding challenges completed
 *  - special   → account level
 */
export const achievements: Achievement[] = [
  // ---- Progress (lessons completed) ----
  { id: "p1", title: "First Steps", description: "Complete your first lesson.", icon: "Footprints", category: "progress", xp: 25, threshold: 1 },
  { id: "p2", title: "Getting the Hang of It", description: "Complete 3 lessons.", icon: "Sprout", category: "progress", xp: 40, threshold: 3 },
  { id: "p3", title: "Curious Gopher", description: "Complete 5 lessons.", icon: "Search", category: "progress", xp: 60, threshold: 5 },
  { id: "p4", title: "Double Digits", description: "Complete 10 lessons.", icon: "BookOpen", category: "progress", xp: 100, threshold: 10 },
  { id: "p5", title: "Bookworm", description: "Complete 15 lessons.", icon: "Library", category: "progress", xp: 130, threshold: 15 },
  { id: "p6", title: "Dedicated Learner", description: "Complete 20 lessons.", icon: "GraduationCap", category: "progress", xp: 160, threshold: 20 },
  { id: "p7", title: "Quarter Century", description: "Complete 25 lessons.", icon: "Award", category: "progress", xp: 200, threshold: 25 },
  { id: "p8", title: "Going Strong", description: "Complete 30 lessons.", icon: "TrendingUp", category: "progress", xp: 240, threshold: 30 },
  { id: "p9", title: "Almost There", description: "Complete 40 lessons.", icon: "Target", category: "progress", xp: 320, threshold: 40 },
  { id: "p10", title: "Fifty & Fabulous", description: "Complete 50 lessons.", icon: "Medal", category: "progress", xp: 400, threshold: 50 },
  { id: "p11", title: "Completionist", description: "Complete every lesson.", icon: "Trophy", category: "progress", xp: 600, threshold: 56 },

  // ---- Mastery (modules completed) ----
  { id: "m1", title: "Module Master", description: "Fully complete your first module.", icon: "CheckCircle", category: "mastery", xp: 80, threshold: 1 },
  { id: "m2", title: "Two for Two", description: "Complete 2 modules.", icon: "Layers", category: "mastery", xp: 120, threshold: 2 },
  { id: "m3", title: "Triple Threat", description: "Complete 3 modules.", icon: "Layers3", category: "mastery", xp: 160, threshold: 3 },
  { id: "m4", title: "Foundation Built", description: "Complete 4 modules.", icon: "Building", category: "mastery", xp: 200, threshold: 4 },
  { id: "m5", title: "Halfway Hero", description: "Complete 5 modules.", icon: "Flag", category: "mastery", xp: 260, threshold: 5 },
  { id: "m6", title: "Six Pack", description: "Complete 6 modules.", icon: "Grid3x3", category: "mastery", xp: 320, threshold: 6 },
  { id: "m7", title: "Lucky Seven", description: "Complete 7 modules.", icon: "Clover", category: "mastery", xp: 380, threshold: 7 },
  { id: "m8", title: "Type Tamer", description: "Complete 8 modules.", icon: "Shapes", category: "mastery", xp: 440, threshold: 8 },
  { id: "m9", title: "Concurrency Conqueror", description: "Complete 9 modules.", icon: "Workflow", category: "mastery", xp: 520, threshold: 9 },
  { id: "m10", title: "Advanced Adept", description: "Complete 10 modules.", icon: "Sparkles", category: "mastery", xp: 620, threshold: 10 },
  { id: "m11", title: "Grand Slam", description: "Complete all 11 modules.", icon: "Crown", category: "mastery", xp: 800, threshold: 11 },

  // ---- Streaks (longest streak in days) ----
  { id: "s1", title: "Day One", description: "Start a learning streak.", icon: "Flame", category: "streak", xp: 20, threshold: 1 },
  { id: "s2", title: "Three-Day Spark", description: "Reach a 3-day streak.", icon: "Flame", category: "streak", xp: 50, threshold: 3 },
  { id: "s3", title: "Working Week", description: "Reach a 5-day streak.", icon: "CalendarDays", category: "streak", xp: 80, threshold: 5 },
  { id: "s4", title: "Lucky Seven Streak", description: "Reach a 7-day streak.", icon: "CalendarCheck", category: "streak", xp: 120, threshold: 7 },
  { id: "s5", title: "Fortnight Fire", description: "Reach a 14-day streak.", icon: "Flame", category: "streak", xp: 200, threshold: 14 },
  { id: "s6", title: "Monthly Master", description: "Reach a 30-day streak.", icon: "CalendarHeart", category: "streak", xp: 350, threshold: 30 },
  { id: "s7", title: "Unstoppable", description: "Reach a 60-day streak.", icon: "Rocket", category: "streak", xp: 500, threshold: 60 },
  { id: "s8", title: "Centurion", description: "Reach a 100-day streak.", icon: "Infinity", category: "streak", xp: 800, threshold: 100 },

  // ---- Challenges (coding challenges completed) ----
  { id: "c1", title: "First Solve", description: "Complete your first coding challenge.", icon: "Code", category: "challenge", xp: 40, threshold: 1 },
  { id: "c2", title: "Problem Solver", description: "Complete 3 coding challenges.", icon: "Code2", category: "challenge", xp: 80, threshold: 3 },
  { id: "c3", title: "Code Crusher", description: "Complete 5 coding challenges.", icon: "Terminal", category: "challenge", xp: 120, threshold: 5 },
  { id: "c4", title: "Algorithm Ace", description: "Complete 10 coding challenges.", icon: "Cpu", category: "challenge", xp: 200, threshold: 10 },
  { id: "c5", title: "Challenge Champion", description: "Complete 15 coding challenges.", icon: "Swords", category: "challenge", xp: 300, threshold: 15 },
  { id: "c6", title: "Coding Machine", description: "Complete 20 coding challenges.", icon: "Bot", category: "challenge", xp: 400, threshold: 20 },
  { id: "c7", title: "Challenge Legend", description: "Complete all coding challenges.", icon: "Gem", category: "challenge", xp: 600, threshold: 23 },

  // ---- Special (account level) ----
  { id: "x1", title: "Level Up!", description: "Reach level 2.", icon: "ArrowUp", category: "special", xp: 30, threshold: 2 },
  { id: "x2", title: "Rising Star", description: "Reach level 3.", icon: "Star", category: "special", xp: 50, threshold: 3 },
  { id: "x3", title: "Solid Footing", description: "Reach level 5.", icon: "Mountain", category: "special", xp: 90, threshold: 5 },
  { id: "x4", title: "Seasoned", description: "Reach level 8.", icon: "Leaf", category: "special", xp: 140, threshold: 8 },
  { id: "x5", title: "Veteran", description: "Reach level 10.", icon: "Shield", category: "special", xp: 200, threshold: 10 },
  { id: "x6", title: "Expert", description: "Reach level 12.", icon: "Brain", category: "special", xp: 260, threshold: 12 },
  { id: "x7", title: "Master", description: "Reach level 16.", icon: "Wand2", category: "special", xp: 340, threshold: 16 },
  { id: "x8", title: "Elite", description: "Reach level 20.", icon: "Diamond", category: "special", xp: 450, threshold: 20 },
  { id: "x9", title: "Legendary", description: "Reach level 26.", icon: "Zap", category: "special", xp: 600, threshold: 26 },
  { id: "x10", title: "Mythic", description: "Reach level 32.", icon: "Flame", category: "special", xp: 750, threshold: 32 },
  { id: "x11", title: "Go Grandmaster", description: "Reach level 40.", icon: "Crown", category: "special", xp: 1000, threshold: 40 },
];

"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Achievement, UserState } from "@/types";
import {
  achievements,
  modules,
  lessons,
  challenges,
  getLesson,
  orderedLessonIds,
} from "@/data";
import { levelFromXp } from "@/lib/xp";
import { todayKey, daysBetween } from "@/lib/utils";
import { getDailyChallenge } from "@/lib/daily";

interface Celebration {
  type: "level" | "achievement" | "lesson";
  title: string;
  description: string;
  level?: number;
  achievement?: Achievement;
}

interface StoreState extends UserState {
  // transient (not persisted)
  celebrations: Celebration[];

  // actions
  setName: (name: string) => void;
  setAvatar: (avatar: string) => void;
  completeLesson: (lessonId: string, quizScorePercent: number) => void;
  completeChallenge: (challengeId: string) => void;
  setDailyChallengeCompleted: () => void;
  recordQuizAttempt: (lessonId: string, scorePercent: number) => void;
  updateSettings: (partial: Partial<UserState["settings"]>) => void;
  resetProgress: () => void;
  dismissCelebration: () => void;
}

const initialUser: UserState = {
  name: "Gopher",
  avatar: "🐹",
  xp: 0,
  createdAt: new Date().toISOString(),
  lessonProgress: {},
  completedChallenges: [],
  unlockedAchievements: {},
  streak: 0,
  longestStreak: 0,
  lastActiveDate: null,
  dailyXp: {},
  dailyChallengeDate: null,
  dailyChallengeCompleted: false,
  settings: {
    dailyGoalXp: 100,
    soundEnabled: true,
    confettiEnabled: true,
    reducedMotion: false,
  },
};

function countCompletedLessons(state: UserState): number {
  return Object.values(state.lessonProgress).filter((p) => p.completed).length;
}

function countCompletedModules(state: UserState): number {
  return modules.filter((m) =>
    m.lessonIds.every((id) => state.lessonProgress[id]?.completed),
  ).length;
}

/** Returns the metric value used to evaluate a given achievement category. */
function metricFor(state: UserState, category: Achievement["category"]): number {
  switch (category) {
    case "progress":
      return countCompletedLessons(state);
    case "mastery":
      return countCompletedModules(state);
    case "streak":
      return state.longestStreak;
    case "challenge":
      return state.completedChallenges.length;
    case "special":
      return levelFromXp(state.xp);
  }
}

/** Mutates state to unlock any newly-earned achievements; returns the new ones. */
function evaluateAchievements(state: StoreState): Achievement[] {
  const now = new Date().toISOString();
  const newly: Achievement[] = [];
  for (const a of achievements) {
    if (state.unlockedAchievements[a.id]) continue;
    if (metricFor(state, a.category) >= a.threshold) {
      state.unlockedAchievements[a.id] = now;
      state.xp += a.xp;
      newly.push(a);
    }
  }
  return newly;
}

function touchStreak(state: StoreState) {
  const today = todayKey();
  if (state.lastActiveDate === today) return;
  if (state.lastActiveDate) {
    const gap = daysBetween(state.lastActiveDate, today);
    state.streak = gap === 1 ? state.streak + 1 : 1;
  } else {
    state.streak = 1;
  }
  state.lastActiveDate = today;
  if (state.streak > state.longestStreak) {
    state.longestStreak = state.streak;
  }
}

function addXp(state: StoreState, amount: number) {
  state.xp += amount;
  const key = todayKey();
  state.dailyXp[key] = (state.dailyXp[key] ?? 0) + amount;
}

export const useStore = create<StoreState>()(
  persist(
    (set) => ({
      ...initialUser,
      celebrations: [],

      setName: (name) => set({ name: name.trim() || "Gopher" }),
      setAvatar: (avatar) => set({ avatar }),

      recordQuizAttempt: (lessonId, scorePercent) =>
        set((s) => {
          const prev = s.lessonProgress[lessonId] ?? {
            completed: false,
            quizScore: 0,
            bestQuizScore: 0,
            attempts: 0,
          };
          return {
            lessonProgress: {
              ...s.lessonProgress,
              [lessonId]: {
                ...prev,
                attempts: prev.attempts + 1,
                quizScore: scorePercent,
                bestQuizScore: Math.max(prev.bestQuizScore, scorePercent),
              },
            },
          };
        }),

      completeLesson: (lessonId, quizScorePercent) =>
        set((s) => {
          const lesson = getLesson(lessonId);
          if (!lesson) return s;
          const draft: StoreState = {
            ...s,
            lessonProgress: { ...s.lessonProgress },
            unlockedAchievements: { ...s.unlockedAchievements },
            dailyXp: { ...s.dailyXp },
          };
          const prev = draft.lessonProgress[lessonId];
          const firstTime = !prev?.completed;

          draft.lessonProgress[lessonId] = {
            completed: true,
            quizScore: quizScorePercent,
            bestQuizScore: Math.max(prev?.bestQuizScore ?? 0, quizScorePercent),
            attempts: (prev?.attempts ?? 0) + 1,
            completedAt: prev?.completedAt ?? new Date().toISOString(),
          };

          const celebrations: Celebration[] = [];
          const levelBefore = levelFromXp(draft.xp);

          if (firstTime) {
            addXp(draft, lesson.xp);
            touchStreak(draft);
            celebrations.push({
              type: "lesson",
              title: "Lesson complete!",
              description: `+${lesson.xp} XP · ${lesson.title}`,
            });
          }

          const newAchievements = evaluateAchievements(draft);
          for (const a of newAchievements) {
            celebrations.push({
              type: "achievement",
              title: "Achievement unlocked!",
              description: `${a.title} · +${a.xp} XP`,
              achievement: a,
            });
          }

          const levelAfter = levelFromXp(draft.xp);
          if (levelAfter > levelBefore) {
            celebrations.push({
              type: "level",
              title: `Level ${levelAfter}!`,
              description: "You leveled up. Keep going!",
              level: levelAfter,
            });
          }

          return { ...draft, celebrations: [...s.celebrations, ...celebrations] };
        }),

      completeChallenge: (challengeId) =>
        set((s) => {
          const challenge = challenges.find((c) => c.id === challengeId);
          if (!challenge) return s;
          if (s.completedChallenges.includes(challengeId)) return s;

          const draft: StoreState = {
            ...s,
            completedChallenges: [...s.completedChallenges, challengeId],
            unlockedAchievements: { ...s.unlockedAchievements },
            dailyXp: { ...s.dailyXp },
          };

          const celebrations: Celebration[] = [];
          const levelBefore = levelFromXp(draft.xp);

          addXp(draft, challenge.xp);
          touchStreak(draft);
          celebrations.push({
            type: "lesson",
            title: "Challenge solved!",
            description: `+${challenge.xp} XP · ${challenge.title}`,
          });

          // If this is today's daily challenge, award the bonus once per day.
          const today = todayKey();
          const isDaily = getDailyChallenge(today).id === challengeId;
          if (isDaily && draft.dailyChallengeDate !== today) {
            const bonus = 50;
            addXp(draft, bonus);
            draft.dailyChallengeDate = today;
            draft.dailyChallengeCompleted = true;
            celebrations.push({
              type: "lesson",
              title: "Daily goal hit!",
              description: `+${bonus} XP daily challenge bonus`,
            });
          }

          const newAchievements = evaluateAchievements(draft);
          for (const a of newAchievements) {
            celebrations.push({
              type: "achievement",
              title: "Achievement unlocked!",
              description: `${a.title} · +${a.xp} XP`,
              achievement: a,
            });
          }

          const levelAfter = levelFromXp(draft.xp);
          if (levelAfter > levelBefore) {
            celebrations.push({
              type: "level",
              title: `Level ${levelAfter}!`,
              description: "You leveled up. Keep going!",
              level: levelAfter,
            });
          }

          return { ...draft, celebrations: [...s.celebrations, ...celebrations] };
        }),

      setDailyChallengeCompleted: () =>
        set((s) => {
          const today = todayKey();
          if (s.dailyChallengeDate === today && s.dailyChallengeCompleted) {
            return s;
          }
          const draft: StoreState = {
            ...s,
            dailyXp: { ...s.dailyXp },
            unlockedAchievements: { ...s.unlockedAchievements },
            dailyChallengeDate: today,
            dailyChallengeCompleted: true,
          };
          const bonus = 50;
          addXp(draft, bonus);
          touchStreak(draft);
          const celebrations: Celebration[] = [
            {
              type: "lesson",
              title: "Daily goal hit!",
              description: `+${bonus} XP daily challenge bonus`,
            },
          ];
          const newAchievements = evaluateAchievements(draft);
          for (const a of newAchievements) {
            celebrations.push({
              type: "achievement",
              title: "Achievement unlocked!",
              description: `${a.title} · +${a.xp} XP`,
              achievement: a,
            });
          }
          return {
            ...draft,
            celebrations: [...s.celebrations, ...celebrations],
          };
        }),

      updateSettings: (partial) =>
        set((s) => ({ settings: { ...s.settings, ...partial } })),

      resetProgress: () =>
        set(() => ({
          ...initialUser,
          createdAt: new Date().toISOString(),
          celebrations: [],
        })),

      dismissCelebration: () =>
        set((s) => ({ celebrations: s.celebrations.slice(1) })),
    }),
    {
      name: "goquest-storage",
      version: 1,
      partialize: (state) => {
        // Persist everything except transient celebrations.
        const { celebrations, ...rest } = state;
        void celebrations;
        return rest;
      },
    },
  ),
);

// ---- Derived selectors (pure helpers usable in components) ----

export function selectCompletedLessonCount(s: UserState): number {
  return countCompletedLessons(s);
}

export function selectCompletedModuleCount(s: UserState): number {
  return countCompletedModules(s);
}

export function selectIsLessonUnlocked(s: UserState, lessonId: string): boolean {
  const idx = orderedLessonIds.indexOf(lessonId);
  if (idx <= 0) return true; // first lesson always unlocked
  const prevId = orderedLessonIds[idx - 1];
  return Boolean(s.lessonProgress[prevId]?.completed);
}

export function selectModuleProgress(s: UserState, moduleId: string): number {
  const m = modules.find((mod) => mod.id === moduleId);
  if (!m || m.lessonIds.length === 0) return 0;
  const done = m.lessonIds.filter(
    (id) => s.lessonProgress[id]?.completed,
  ).length;
  return done / m.lessonIds.length;
}

export function selectOverallProgress(s: UserState): number {
  if (lessons.length === 0) return 0;
  return countCompletedLessons(s) / lessons.length;
}

export function selectTodayXp(s: UserState): number {
  return s.dailyXp[todayKey()] ?? 0;
}

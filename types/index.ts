export type Difficulty = "beginner" | "intermediate" | "advanced";

export type QuizType = "multiple-choice" | "fill-blank" | "code-prediction";

export interface QuizQuestion {
  id: string;
  type: QuizType;
  prompt: string;
  /** Optional code block displayed above the choices. */
  code?: string;
  /** Choices for multiple-choice / code-prediction questions. */
  options?: string[];
  /** Index into options for choice questions, or the exact string for fill-blank. */
  answer: number | string;
  explanation: string;
}

export interface CodingChallenge {
  id: string;
  title: string;
  difficulty: Difficulty;
  description: string;
  exampleInput: string;
  exampleOutput: string;
  starterCode: string;
  hints: string[];
  solution: string;
  solutionExplanation: string;
  xp: number;
}

export type TheoryBlock =
  | { kind: "paragraph"; text: string }
  | { kind: "heading"; text: string }
  | { kind: "code"; code: string; caption?: string }
  | { kind: "callout"; tone: "tip" | "warning" | "info"; text: string }
  | { kind: "list"; items: string[] }
  | { kind: "diagram"; title: string; rows: string[] };

export interface Lesson {
  id: string;
  slug: string;
  moduleId: string;
  title: string;
  summary: string;
  difficulty: Difficulty;
  estimatedMinutes: number;
  xp: number;
  theory: TheoryBlock[];
  quiz: QuizQuestion[];
  challenge?: CodingChallenge;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  icon: string;
  difficulty: Difficulty;
  color: string;
  lessonIds: string[];
}

export interface RoadmapSection {
  id: string;
  title: string;
  description: string;
  moduleIds: string[];
}

export type AchievementCategory =
  | "progress"
  | "streak"
  | "mastery"
  | "challenge"
  | "special";

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: AchievementCategory;
  xp: number;
  /** Threshold value used by the unlock checker. */
  threshold: number;
}

export interface LessonProgress {
  completed: boolean;
  quizScore: number; // 0-100
  bestQuizScore: number;
  completedAt?: string;
  attempts: number;
}

export interface UserSettings {
  dailyGoalXp: number;
  soundEnabled: boolean;
  confettiEnabled: boolean;
  reducedMotion: boolean;
}

export interface UserState {
  name: string;
  avatar: string;
  xp: number;
  createdAt: string;
  // progress maps lessonId -> progress
  lessonProgress: Record<string, LessonProgress>;
  completedChallenges: string[];
  unlockedAchievements: Record<string, string>; // id -> ISO date
  streak: number;
  longestStreak: number;
  lastActiveDate: string | null;
  // dailyXp maps "YYYY-MM-DD" -> xp earned that day
  dailyXp: Record<string, number>;
  dailyChallengeDate: string | null;
  dailyChallengeCompleted: boolean;
  settings: UserSettings;
}

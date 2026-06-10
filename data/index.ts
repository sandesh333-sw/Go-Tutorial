import type { Lesson, Module, CodingChallenge } from "@/types";
import { modules, roadmapSections } from "./modules";
import { introLessons } from "./lessons/intro";
import { basicsLessons } from "./lessons/basics";
import { controlLessons } from "./lessons/control";
import { functionsLessons } from "./lessons/functions";
import { collectionsLessons } from "./lessons/collections";
import { structsLessons } from "./lessons/structs";
import { interfacesLessons } from "./lessons/interfaces";
import { errorsLessons } from "./lessons/errors";
import { concurrencyLessons } from "./lessons/concurrency";
import { advancedLessons } from "./lessons/advanced";
import { projectsLessons } from "./lessons/projects";
import { achievements } from "./achievements";

export const lessons: Lesson[] = [
  ...introLessons,
  ...basicsLessons,
  ...controlLessons,
  ...functionsLessons,
  ...collectionsLessons,
  ...structsLessons,
  ...interfacesLessons,
  ...errorsLessons,
  ...concurrencyLessons,
  ...advancedLessons,
  ...projectsLessons,
];

export { modules, roadmapSections, achievements };

const lessonById = new Map(lessons.map((l) => [l.id, l]));
const moduleById = new Map(modules.map((m) => [m.id, m]));

export function getLesson(id: string): Lesson | undefined {
  return lessonById.get(id);
}

export function getModule(id: string): Module | undefined {
  return moduleById.get(id);
}

export function getModuleLessons(moduleId: string): Lesson[] {
  const m = moduleById.get(moduleId);
  if (!m) return [];
  return m.lessonIds
    .map((id) => lessonById.get(id))
    .filter((l): l is Lesson => Boolean(l));
}

/** The full ordered list of lessons, used to compute unlock order. */
export const orderedLessonIds: string[] = modules.flatMap((m) => m.lessonIds);

export function getLessonIndex(id: string): number {
  return orderedLessonIds.indexOf(id);
}

export function getPrevNextLesson(id: string): {
  prev: Lesson | undefined;
  next: Lesson | undefined;
} {
  const idx = getLessonIndex(id);
  const prevId = idx > 0 ? orderedLessonIds[idx - 1] : undefined;
  const nextId =
    idx >= 0 && idx < orderedLessonIds.length - 1
      ? orderedLessonIds[idx + 1]
      : undefined;
  return {
    prev: prevId ? lessonById.get(prevId) : undefined,
    next: nextId ? lessonById.get(nextId) : undefined,
  };
}

export interface ChallengeWithLesson extends CodingChallenge {
  lessonId: string;
  lessonTitle: string;
  moduleId: string;
}

export const challenges: ChallengeWithLesson[] = lessons
  .filter((l) => l.challenge)
  .map((l) => ({
    ...(l.challenge as CodingChallenge),
    lessonId: l.id,
    lessonTitle: l.title,
    moduleId: l.moduleId,
  }));

const challengeById = new Map(challenges.map((c) => [c.id, c]));

export function getChallenge(id: string): ChallengeWithLesson | undefined {
  return challengeById.get(id);
}

export const totalLessons = lessons.length;
export const totalChallenges = challenges.length;
export const totalQuizQuestions = lessons.reduce(
  (sum, l) => sum + l.quiz.length,
  0,
);
export const totalXpAvailable = lessons.reduce(
  (sum, l) => sum + l.xp + (l.challenge?.xp ?? 0),
  0,
);

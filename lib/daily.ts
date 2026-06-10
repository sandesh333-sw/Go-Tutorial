import { challenges, type ChallengeWithLesson } from "@/data";
import { todayKey } from "@/lib/utils";

/** Deterministically pick a daily challenge from a date string. */
export function getDailyChallenge(
  date: string = todayKey(),
): ChallengeWithLesson {
  let hash = 0;
  for (let i = 0; i < date.length; i++) {
    hash = (hash * 31 + date.charCodeAt(i)) >>> 0;
  }
  const index = hash % challenges.length;
  return challenges[index];
}

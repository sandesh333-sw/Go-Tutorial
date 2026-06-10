"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Zap,
  Flame,
  BookOpen,
  Trophy,
  Target,
  ArrowRight,
  Play,
  Calendar,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { StatCard } from "@/components/stat-card";
import { XpRing } from "@/components/xp-ring";
import { Icon } from "@/components/icon";
import {
  useStore,
  selectCompletedLessonCount,
  selectOverallProgress,
  selectTodayXp,
} from "@/store/use-store";
import { useHydrated } from "@/hooks/use-hydrated";
import { getLevelInfo, rankTitle } from "@/lib/xp";
import { getDailyChallenge } from "@/lib/daily";
import {
  orderedLessonIds,
  getLesson,
  achievements,
  totalLessons,
} from "@/data";

export default function DashboardPage() {
  const hydrated = useHydrated();
  const state = useStore();
  const dailyChallenge = getDailyChallenge();

  const xp = hydrated ? state.xp : 0;
  const levelInfo = getLevelInfo(xp);
  const completedLessons = hydrated ? selectCompletedLessonCount(state) : 0;
  const overall = hydrated ? selectOverallProgress(state) : 0;
  const todayXp = hydrated ? selectTodayXp(state) : 0;
  const unlockedCount = hydrated
    ? Object.keys(state.unlockedAchievements).length
    : 0;
  const goal = state.settings.dailyGoalXp;

  // Find the next lesson to continue.
  const nextLessonId =
    orderedLessonIds.find((id) => !state.lessonProgress[id]?.completed) ??
    orderedLessonIds[0];
  const nextLesson = getLesson(nextLessonId);

  const recentAchievements = hydrated
    ? achievements
        .filter((a) => state.unlockedAchievements[a.id])
        .slice(-4)
        .reverse()
    : [];

  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold tracking-tight">
          Welcome back, {hydrated ? state.name : "Gopher"}! 👋
        </h1>
        <p className="text-muted-foreground">
          {hydrated ? rankTitle(levelInfo.level) : "Gopher Hatchling"} · Keep your
          quest going.
        </p>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Level card */}
        <Card className="lg:col-span-1">
          <CardContent className="flex flex-col items-center gap-4 p-6">
            <XpRing
              progress={levelInfo.progress}
              label={`Lv ${levelInfo.level}`}
              sublabel={`${levelInfo.xpIntoLevel}/${levelInfo.xpForThisLevel} XP`}
            />
            <div className="text-center">
              <p className="font-semibold">{hydrated ? rankTitle(levelInfo.level) : "Gopher Hatchling"}</p>
              <p className="text-sm text-muted-foreground">
                {levelInfo.nextLevelXp - xp} XP to level {levelInfo.level + 1}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-4 lg:col-span-2">
          <StatCard icon={Zap} label="Total XP" value={xp} accent="text-amber-500" />
          <StatCard
            icon={Flame}
            label="Day streak"
            value={hydrated ? state.streak : 0}
            hint={`Longest: ${hydrated ? state.longestStreak : 0}`}
            accent="text-orange-500"
          />
          <StatCard
            icon={BookOpen}
            label="Lessons done"
            value={`${completedLessons}/${totalLessons}`}
            accent="text-go-cyan"
          />
          <StatCard
            icon={Trophy}
            label="Achievements"
            value={`${unlockedCount}/${achievements.length}`}
            accent="text-violet-500"
          />
        </div>
      </div>

      {/* Daily goal + continue */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Overall progress</span>
              <Badge variant="info">{Math.round(overall * 100)}%</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <Progress value={overall * 100} className="h-3" />
            {nextLesson && (
              <div className="flex flex-col gap-3 rounded-xl border bg-muted/30 p-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase text-muted-foreground">
                    {completedLessons > 0 ? "Continue learning" : "Start here"}
                  </p>
                  <p className="text-lg font-semibold">{nextLesson.title}</p>
                  <p className="text-sm text-muted-foreground">
                    {nextLesson.summary}
                  </p>
                </div>
                <Link href={`/lessons/${nextLesson.id}`}>
                  <Button variant="gradient">
                    <Play className="h-4 w-4" /> {completedLessons > 0 ? "Continue" : "Begin"}
                  </Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Daily goal */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Target className="h-4 w-4 text-go-cyan" /> Daily goal
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-end justify-between">
              <span className="text-3xl font-bold">{todayXp}</span>
              <span className="text-sm text-muted-foreground">/ {goal} XP</span>
            </div>
            <Progress
              value={Math.min(100, (todayXp / goal) * 100)}
              className="h-2"
              indicatorClassName="from-amber-400 to-orange-500"
            />
            <p className="text-sm text-muted-foreground">
              {todayXp >= goal
                ? "🎉 Daily goal reached! Amazing work."
                : `Earn ${goal - todayXp} more XP to hit today's goal.`}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Daily challenge */}
      <Card className="overflow-hidden">
        <div className="grid gap-0 md:grid-cols-[1fr_auto]">
          <CardContent className="p-6">
            <div className="mb-2 flex items-center gap-2">
              <Calendar className="h-4 w-4 text-go-cyan" />
              <span className="text-xs font-semibold uppercase text-muted-foreground">
                Daily challenge
              </span>
              {hydrated && state.dailyChallengeCompleted && (
                <Badge variant="success">Completed</Badge>
              )}
            </div>
            <h3 className="text-xl font-bold">{dailyChallenge.title}</h3>
            <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
              {dailyChallenge.description}
            </p>
            <div className="mt-4 flex items-center gap-3">
              <Link href={`/challenges/${dailyChallenge.id}`}>
                <Button variant="gradient">
                  Take the challenge <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <span className="text-sm font-semibold text-amber-500">
                +{dailyChallenge.xp} XP · +50 bonus
              </span>
            </div>
          </CardContent>
          <div className="hidden items-center justify-center bg-gradient-to-br from-go-cyan/15 to-violet-500/15 p-8 md:flex">
            <span className="text-6xl">🎯</span>
          </div>
        </div>
      </Card>

      {/* Recent achievements */}
      {recentAchievements.length > 0 && (
        <div>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl font-bold">Recent achievements</h2>
            <Link href="/achievements">
              <Button variant="ghost" size="sm">
                View all <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {recentAchievements.map((a) => (
              <div
                key={a.id}
                className="flex items-center gap-3 rounded-xl border bg-card p-4"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-go-cyan to-violet-500 text-white">
                  <Icon name={a.icon} className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{a.title}</p>
                  <p className="text-xs text-amber-500">+{a.xp} XP</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

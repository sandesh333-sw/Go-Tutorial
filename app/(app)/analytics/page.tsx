"use client";

import { motion } from "framer-motion";
import { TrendingUp, Calendar, Target, Award, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Icon } from "@/components/icon";
import {
  useStore,
  selectModuleProgress,
  selectCompletedLessonCount,
} from "@/store/use-store";
import { useHydrated } from "@/hooks/use-hydrated";
import { modules, lessons, achievements, totalChallenges } from "@/data";
import { todayKey } from "@/lib/utils";

function lastNDays(n: number): string[] {
  const out: string[] = [];
  const today = new Date();
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    out.push(d.toISOString().slice(0, 10));
  }
  return out;
}

const dayLabel = (key: string) =>
  new Date(key + "T00:00:00").toLocaleDateString(undefined, {
    weekday: "short",
  });

export default function AnalyticsPage() {
  const hydrated = useHydrated();
  const state = useStore();

  const days = lastNDays(7);
  const dailyXp = hydrated ? state.dailyXp : {};
  const weekData = days.map((d) => ({
    key: d,
    label: dayLabel(d),
    xp: dailyXp[d] ?? 0,
    isToday: d === todayKey(),
  }));
  const maxXp = Math.max(10, ...weekData.map((d) => d.xp));
  const weekTotal = weekData.reduce((s, d) => s + d.xp, 0);

  const completedLessons = hydrated ? selectCompletedLessonCount(state) : 0;

  // Quiz accuracy: average bestQuizScore over completed lessons.
  const completedProgress = hydrated
    ? Object.values(state.lessonProgress).filter((p) => p.completed)
    : [];
  const avgScore =
    completedProgress.length > 0
      ? Math.round(
          completedProgress.reduce((s, p) => s + p.bestQuizScore, 0) /
            completedProgress.length,
        )
      : 0;

  const totalAttempts = hydrated
    ? Object.values(state.lessonProgress).reduce((s, p) => s + p.attempts, 0)
    : 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Progress Analytics</h1>
        <p className="text-muted-foreground">
          Track your learning trends over time.
        </p>
      </div>

      {/* Top stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          {
            icon: Zap,
            label: "XP this week",
            value: weekTotal,
            color: "text-amber-500",
          },
          {
            icon: Target,
            label: "Avg quiz score",
            value: `${avgScore}%`,
            color: "text-go-cyan",
          },
          {
            icon: TrendingUp,
            label: "Quiz attempts",
            value: totalAttempts,
            color: "text-violet-500",
          },
          {
            icon: Calendar,
            label: "Current streak",
            value: hydrated ? state.streak : 0,
            color: "text-orange-500",
          },
        ].map((s) => (
          <Card key={s.label}>
            <CardContent className="p-5">
              <s.icon className={`mb-2 h-5 w-5 ${s.color}`} />
              <div className="text-2xl font-bold">{s.value}</div>
              <div className="text-sm text-muted-foreground">{s.label}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Weekly XP chart */}
      <Card>
        <CardHeader>
          <CardTitle>XP — last 7 days</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex h-48 items-end justify-between gap-2 sm:gap-4">
            {weekData.map((d, i) => (
              <div
                key={d.key}
                className="flex flex-1 flex-col items-center gap-2"
              >
                <span className="text-xs font-medium text-muted-foreground">
                  {d.xp}
                </span>
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${(d.xp / maxXp) * 100}%` }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className={`w-full min-h-[4px] rounded-t-lg ${
                    d.isToday
                      ? "bg-gradient-to-t from-go-cyan to-violet-500"
                      : "bg-go-cyan/40"
                  }`}
                />
                <span className="text-xs text-muted-foreground">{d.label}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Module breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Completion by module</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {modules.map((m) => {
              const p = hydrated ? selectModuleProgress(state, m.id) : 0;
              return (
                <div key={m.id} className="flex items-center gap-3">
                  <span
                    className="grid h-7 w-7 shrink-0 place-items-center rounded-md text-white"
                    style={{ backgroundColor: m.color }}
                  >
                    <Icon name={m.icon} className="h-3.5 w-3.5" />
                  </span>
                  <div className="flex-1">
                    <div className="mb-1 flex justify-between text-xs">
                      <span>{m.title}</span>
                      <span className="text-muted-foreground">
                        {Math.round(p * 100)}%
                      </span>
                    </div>
                    <Progress value={p * 100} className="h-1.5" />
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        {/* Summary */}
        <Card>
          <CardHeader>
            <CardTitle>Lifetime summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <SummaryRow
              icon={Award}
              label="Lessons completed"
              value={`${completedLessons} / ${lessons.length}`}
            />
            <SummaryRow
              icon={Zap}
              label="Total XP earned"
              value={hydrated ? state.xp : 0}
            />
            <SummaryRow
              icon={Target}
              label="Challenges solved"
              value={`${hydrated ? state.completedChallenges.length : 0} / ${totalChallenges}`}
            />
            <SummaryRow
              icon={Award}
              label="Achievements unlocked"
              value={`${hydrated ? Object.keys(state.unlockedAchievements).length : 0} / ${achievements.length}`}
            />
            <SummaryRow
              icon={Calendar}
              label="Longest streak"
              value={`${hydrated ? state.longestStreak : 0} days`}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function SummaryRow({
  icon: IconCmp,
  label,
  value,
}: {
  icon: typeof Award;
  label: string;
  value: string | number;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="flex items-center gap-2 text-sm text-muted-foreground">
        <IconCmp className="h-4 w-4" /> {label}
      </span>
      <span className="font-semibold">{value}</span>
    </div>
  );
}

"use client";

import { useState } from "react";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { AchievementCard } from "@/components/achievement-card";
import { achievements } from "@/data";
import { useStore } from "@/store/use-store";
import { useHydrated } from "@/hooks/use-hydrated";
import type { AchievementCategory } from "@/types";

const categories: { id: AchievementCategory | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "progress", label: "Progress" },
  { id: "mastery", label: "Mastery" },
  { id: "streak", label: "Streaks" },
  { id: "challenge", label: "Challenges" },
  { id: "special", label: "Special" },
];

export default function AchievementsPage() {
  const hydrated = useHydrated();
  const unlocked = useStore((s) => s.unlockedAchievements);
  const [cat, setCat] = useState<AchievementCategory | "all">("all");

  const unlockedCount = hydrated ? Object.keys(unlocked).length : 0;
  const pct = Math.round((unlockedCount / achievements.length) * 100);

  const visible = achievements.filter(
    (a) => cat === "all" || a.category === cat,
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Achievements</h1>
        <p className="text-muted-foreground">
          {unlockedCount} of {achievements.length} unlocked ({pct}%)
        </p>
        <Progress value={pct} className="mt-3 h-3 max-w-md" />
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <Button
            key={c.id}
            size="sm"
            variant={cat === c.id ? "default" : "outline"}
            onClick={() => setCat(c.id)}
          >
            {c.label}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {visible.map((a) => (
          <AchievementCard
            key={a.id}
            achievement={a}
            unlocked={hydrated && Boolean(unlocked[a.id])}
            unlockedAt={unlocked[a.id]}
          />
        ))}
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Circle, Trophy, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { challenges } from "@/data";
import { useStore } from "@/store/use-store";
import { useHydrated } from "@/hooks/use-hydrated";
import { getDailyChallenge } from "@/lib/daily";
import type { Difficulty } from "@/types";
import { cn } from "@/lib/utils";

const difficultyVariant = {
  beginner: "success",
  intermediate: "warning",
  advanced: "destructive",
} as const;

const filters: (Difficulty | "all")[] = [
  "all",
  "beginner",
  "intermediate",
  "advanced",
];

export default function ChallengesPage() {
  const hydrated = useHydrated();
  const completedChallenges = useStore((s) => s.completedChallenges);
  const [filter, setFilter] = useState<Difficulty | "all">("all");
  const daily = getDailyChallenge();

  const visible = challenges.filter(
    (c) => filter === "all" || c.difficulty === filter,
  );
  const doneCount = hydrated ? completedChallenges.length : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Coding Challenges</h1>
          <p className="text-muted-foreground">
            Apply what you've learned. {doneCount}/{challenges.length} solved.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <Button
              key={f}
              size="sm"
              variant={filter === f ? "default" : "outline"}
              className="capitalize"
              onClick={() => setFilter(f)}
            >
              {f}
            </Button>
          ))}
        </div>
      </div>

      {/* Daily highlight */}
      <Link href={`/challenges/${daily.id}`}>
        <Card className="overflow-hidden border-go-cyan/40 bg-gradient-to-r from-go-cyan/10 to-violet-500/10 transition-transform hover:-translate-y-0.5">
          <CardContent className="flex items-center justify-between p-5">
            <div className="flex items-center gap-4">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-go-cyan to-violet-500 text-2xl text-white">
                🎯
              </span>
              <div>
                <p className="text-xs font-semibold uppercase text-muted-foreground">
                  Daily challenge · +50 bonus XP
                </p>
                <p className="text-lg font-bold">{daily.title}</p>
              </div>
            </div>
            <Star className="h-6 w-6 text-amber-500" />
          </CardContent>
        </Card>
      </Link>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((c) => {
          const done = hydrated && completedChallenges.includes(c.id);
          return (
            <Link key={c.id} href={`/challenges/${c.id}`}>
              <Card
                className={cn(
                  "h-full transition-transform hover:-translate-y-1 hover:shadow-md",
                  done && "border-emerald-500/40",
                )}
              >
                <CardContent className="flex h-full flex-col p-5">
                  <div className="mb-2 flex items-center justify-between">
                    <Badge variant={difficultyVariant[c.difficulty]}>
                      {c.difficulty}
                    </Badge>
                    {done ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                    ) : (
                      <Circle className="h-5 w-5 text-muted-foreground" />
                    )}
                  </div>
                  <h3 className="font-bold">{c.title}</h3>
                  <p className="mt-1 line-clamp-2 flex-1 text-sm text-muted-foreground">
                    {c.description}
                  </p>
                  <div className="mt-3 flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{c.lessonTitle}</span>
                    <span className="flex items-center gap-1 font-semibold text-amber-500">
                      <Trophy className="h-4 w-4" /> {c.xp}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

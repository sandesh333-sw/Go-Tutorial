"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Award, Check, Pencil, Flame, Zap, BookOpen, Code2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/icon";
import { XpRing } from "@/components/xp-ring";
import {
  useStore,
  selectCompletedLessonCount,
  selectModuleProgress,
  selectOverallProgress,
} from "@/store/use-store";
import { useHydrated } from "@/hooks/use-hydrated";
import { getLevelInfo, rankTitle } from "@/lib/xp";
import { modules, achievements, totalChallenges } from "@/data";
import { formatDate } from "@/lib/utils";

const avatarOptions = ["🐹", "🦫", "🐭", "🦊", "🐼", "🐨", "🦉", "🐲", "🚀", "⚡", "🧠", "👾"];

export default function ProfilePage() {
  const hydrated = useHydrated();
  const state = useStore();
  const setName = useStore((s) => s.setName);
  const setAvatar = useStore((s) => s.setAvatar);

  const [editing, setEditing] = useState(false);
  const [draftName, setDraftName] = useState(state.name);

  const xp = hydrated ? state.xp : 0;
  const levelInfo = getLevelInfo(xp);
  const overall = hydrated ? selectOverallProgress(state) : 0;
  const completedLessons = hydrated ? selectCompletedLessonCount(state) : 0;
  const unlockedCount = hydrated
    ? Object.keys(state.unlockedAchievements).length
    : 0;
  const challengesDone = hydrated ? state.completedChallenges.length : 0;
  const isComplete = overall >= 1;

  const saveName = () => {
    setName(draftName);
    setEditing(false);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Profile</h1>

      {/* Identity card */}
      <Card>
        <CardContent className="flex flex-col items-center gap-6 p-6 sm:flex-row sm:items-start">
          <XpRing
            progress={levelInfo.progress}
            size={120}
            label={hydrated ? state.avatar : "🐹"}
            sublabel={`Lv ${levelInfo.level}`}
          />
          <div className="flex-1 text-center sm:text-left">
            {editing ? (
              <div className="flex items-center justify-center gap-2 sm:justify-start">
                <Input
                  value={draftName}
                  onChange={(e) => setDraftName(e.target.value)}
                  className="max-w-xs"
                  maxLength={24}
                  onKeyDown={(e) => e.key === "Enter" && saveName()}
                />
                <Button size="icon" onClick={saveName}>
                  <Check className="h-4 w-4" />
                </Button>
              </div>
            ) : (
              <div className="flex items-center justify-center gap-2 sm:justify-start">
                <h2 className="text-2xl font-bold">
                  {hydrated ? state.name : "Gopher"}
                </h2>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => {
                    setDraftName(state.name);
                    setEditing(true);
                  }}
                >
                  <Pencil className="h-4 w-4" />
                </Button>
              </div>
            )}
            <p className="mt-1 text-go-cyan">{rankTitle(levelInfo.level)}</p>
            <p className="text-sm text-muted-foreground">
              Joined {hydrated ? formatDate(state.createdAt) : "—"}
            </p>

            <div className="mt-4">
              <p className="mb-2 text-xs font-semibold uppercase text-muted-foreground">
                Choose your avatar
              </p>
              <div className="flex flex-wrap justify-center gap-2 sm:justify-start">
                {avatarOptions.map((a) => (
                  <button
                    key={a}
                    onClick={() => setAvatar(a)}
                    className={`grid h-9 w-9 place-items-center rounded-lg border text-lg transition-colors hover:bg-accent ${
                      hydrated && state.avatar === a
                        ? "border-go-cyan bg-go-cyan/10"
                        : ""
                    }`}
                  >
                    {a}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick stats */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          { icon: Zap, label: "Total XP", value: xp, color: "text-amber-500" },
          {
            icon: Flame,
            label: "Best streak",
            value: hydrated ? state.longestStreak : 0,
            color: "text-orange-500",
          },
          {
            icon: BookOpen,
            label: "Lessons",
            value: completedLessons,
            color: "text-go-cyan",
          },
          {
            icon: Code2,
            label: "Challenges",
            value: `${challengesDone}/${totalChallenges}`,
            color: "text-emerald-500",
          },
        ].map((s) => (
          <Card key={s.label}>
            <CardContent className="p-4 text-center">
              <s.icon className={`mx-auto mb-1 h-5 w-5 ${s.color}`} />
              <div className="text-xl font-bold">{s.value}</div>
              <div className="text-xs text-muted-foreground">{s.label}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Module mastery */}
      <Card>
        <CardHeader>
          <CardTitle>Module mastery</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {modules.map((m) => {
            const p = hydrated ? selectModuleProgress(state, m.id) : 0;
            return (
              <div key={m.id} className="flex items-center gap-3">
                <span
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-white"
                  style={{ backgroundColor: m.color }}
                >
                  <Icon name={m.icon} className="h-4 w-4" />
                </span>
                <div className="flex-1">
                  <div className="mb-1 flex justify-between text-sm">
                    <span className="font-medium">{m.title}</span>
                    <span className="text-muted-foreground">
                      {Math.round(p * 100)}%
                    </span>
                  </div>
                  <Progress value={p * 100} className="h-1.5" />
                </div>
                {p >= 1 && <Badge variant="success">Mastered</Badge>}
              </div>
            );
          })}
        </CardContent>
      </Card>

      {/* Certificate */}
      <Card
        className={
          isComplete
            ? "border-amber-500/50 bg-gradient-to-br from-amber-500/10 to-go-cyan/10"
            : ""
        }
      >
        <CardContent className="p-8 text-center">
          {isComplete ? (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
            >
              <Award className="mx-auto mb-3 h-14 w-14 text-amber-500" />
              <h3 className="text-2xl font-bold">Certificate of Completion</h3>
              <p className="mt-2 text-muted-foreground">
                This certifies that{" "}
                <span className="font-semibold text-foreground">
                  {state.name}
                </span>{" "}
                has completed the entire GoQuest curriculum, earning {xp} XP,
                reaching level {levelInfo.level}, and unlocking {unlockedCount}{" "}
                achievements.
              </p>
              <p className="mt-3 text-sm text-muted-foreground">
                🎉 Certified Go Grandmaster 🎉
              </p>
            </motion.div>
          ) : (
            <>
              <Award className="mx-auto mb-3 h-14 w-14 text-muted-foreground/40" />
              <h3 className="text-xl font-bold">
                Completion Certificate locked
              </h3>
              <p className="mt-2 text-muted-foreground">
                Complete all lessons to earn your certificate. You're{" "}
                {Math.round(overall * 100)}% of the way there!
              </p>
              <Progress
                value={overall * 100}
                className="mx-auto mt-4 h-3 max-w-md"
              />
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Clock,
  Zap,
  ArrowLeft,
  ArrowRight,
  Lock,
  CheckCircle2,
  BookOpen,
  Brain,
  Code2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TheoryRenderer } from "@/components/lesson/theory-renderer";
import { Quiz } from "@/components/lesson/quiz";
import { ChallengeView } from "@/components/challenge/challenge-view";
import { Icon } from "@/components/icon";
import {
  getLesson,
  getModule,
  getPrevNextLesson,
  challenges,
} from "@/data";
import {
  useStore,
  selectIsLessonUnlocked,
} from "@/store/use-store";
import { useHydrated } from "@/hooks/use-hydrated";

const difficultyVariant = {
  beginner: "success",
  intermediate: "warning",
  advanced: "destructive",
} as const;

export function LessonView({ lessonId }: { lessonId: string }) {
  const hydrated = useHydrated();
  const lesson = getLesson(lessonId);
  const mod = lesson ? getModule(lesson.moduleId) : undefined;
  const { prev, next } = getPrevNextLesson(lessonId);

  const state = useStore();
  const completeLesson = useStore((s) => s.completeLesson);
  const recordQuizAttempt = useStore((s) => s.recordQuizAttempt);

  const [tab, setTab] = useState("theory");

  if (!lesson || !mod) return null;

  const unlocked = hydrated ? selectIsLessonUnlocked(state, lessonId) : true;
  const progress = state.lessonProgress[lessonId];
  const isComplete = hydrated && progress?.completed;
  const challenge = challenges.find((c) => c.id === lesson.challenge?.id);

  if (hydrated && !unlocked) {
    return (
      <div className="mx-auto max-w-xl py-20 text-center">
        <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-muted">
          <Lock className="h-8 w-8 text-muted-foreground" />
        </div>
        <h1 className="text-2xl font-bold">Lesson locked</h1>
        <p className="mt-2 text-muted-foreground">
          Complete the previous lesson to unlock “{lesson.title}”.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          {prev && (
            <Link href={`/lessons/${prev.id}`}>
              <Button variant="gradient">
                <ArrowLeft className="h-4 w-4" /> Go to {prev.title}
              </Button>
            </Link>
          )}
          <Link href="/roadmap">
            <Button variant="outline">Back to roadmap</Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleQuizComplete = (scorePercent: number) => {
    recordQuizAttempt(lessonId, scorePercent);
    completeLesson(lessonId, scorePercent);
    if (challenge) setTab("challenge");
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* Breadcrumb / header */}
      <div>
        <Link
          href="/roadmap"
          className="mb-3 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" /> Roadmap
        </Link>
        <div className="flex items-center gap-3">
          <span
            className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-white"
            style={{ backgroundColor: mod.color }}
          >
            <Icon name={mod.icon} className="h-6 w-6" />
          </span>
          <div>
            <p className="text-sm text-muted-foreground">{mod.title}</p>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {lesson.title}
            </h1>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <Badge variant={difficultyVariant[lesson.difficulty]}>
            {lesson.difficulty}
          </Badge>
          <Badge variant="outline" className="gap-1">
            <Clock className="h-3 w-3" /> {lesson.estimatedMinutes} min
          </Badge>
          <Badge variant="outline" className="gap-1">
            <Zap className="h-3 w-3" /> {lesson.xp} XP
          </Badge>
          {isComplete && (
            <Badge variant="success" className="gap-1">
              <CheckCircle2 className="h-3 w-3" /> Completed
            </Badge>
          )}
        </div>
      </div>

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList className="w-full justify-start">
          <TabsTrigger value="theory">
            <BookOpen className="mr-1.5 h-4 w-4" /> Theory
          </TabsTrigger>
          <TabsTrigger value="quiz">
            <Brain className="mr-1.5 h-4 w-4" /> Quiz
          </TabsTrigger>
          {challenge && (
            <TabsTrigger value="challenge">
              <Code2 className="mr-1.5 h-4 w-4" /> Challenge
            </TabsTrigger>
          )}
        </TabsList>

        <TabsContent value="theory">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <Card>
              <CardContent className="p-6">
                <p className="mb-5 text-lg text-muted-foreground">
                  {lesson.summary}
                </p>
                <TheoryRenderer blocks={lesson.theory} />
              </CardContent>
            </Card>
            <div className="mt-5 flex justify-end">
              <Button onClick={() => setTab("quiz")} variant="gradient">
                Take the quiz <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </motion.div>
        </TabsContent>

        <TabsContent value="quiz">
          <Quiz questions={lesson.quiz} onComplete={handleQuizComplete} />
          {isComplete && (
            <div className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm">
              ✅ You've completed this lesson. Best quiz score:{" "}
              <span className="font-semibold">
                {progress?.bestQuizScore ?? 0}%
              </span>
              .
            </div>
          )}
        </TabsContent>

        {challenge && (
          <TabsContent value="challenge">
            <ChallengeView challenge={challenge} />
          </TabsContent>
        )}
      </Tabs>

      {/* Prev / next nav */}
      <div className="flex items-center justify-between gap-3 border-t pt-6">
        {prev ? (
          <Link href={`/lessons/${prev.id}`} className="min-w-0">
            <Button variant="outline" className="max-w-full">
              <ArrowLeft className="h-4 w-4" />
              <span className="truncate">{prev.title}</span>
            </Button>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/lessons/${next.id}`} className="min-w-0">
            <Button
              variant={isComplete ? "gradient" : "outline"}
              className="max-w-full"
            >
              <span className="truncate">{next.title}</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        ) : (
          <Link href="/dashboard">
            <Button variant="gradient">
              Finish <CheckCircle2 className="h-4 w-4" />
            </Button>
          </Link>
        )}
      </div>
    </div>
  );
}

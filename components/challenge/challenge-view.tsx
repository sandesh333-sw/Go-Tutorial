"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Lightbulb, Eye, CheckCircle2, Trophy } from "lucide-react";
import type { ChallengeWithLesson } from "@/data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CodeBlock } from "@/components/code-block";
import { useStore } from "@/store/use-store";
import { useHydrated } from "@/hooks/use-hydrated";
import { cn } from "@/lib/utils";

const difficultyVariant = {
  beginner: "success",
  intermediate: "warning",
  advanced: "destructive",
} as const;

export function ChallengeView({
  challenge,
}: {
  challenge: ChallengeWithLesson;
}) {
  const hydrated = useHydrated();
  const completed = useStore((s) =>
    s.completedChallenges.includes(challenge.id),
  );
  const completeChallenge = useStore((s) => s.completeChallenge);

  const [revealedHints, setRevealedHints] = useState(0);
  const [showSolution, setShowSolution] = useState(false);

  const markDone = () => {
    completeChallenge(challenge.id);
  };

  const isDone = hydrated && completed;

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <Badge variant={difficultyVariant[challenge.difficulty]}>
                {challenge.difficulty}
              </Badge>
              <span className="flex items-center gap-1 text-sm font-semibold text-amber-500">
                <Trophy className="h-4 w-4" /> {challenge.xp} XP
              </span>
            </div>
            <CardTitle className="mt-2 text-2xl">{challenge.title}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="leading-relaxed text-muted-foreground">
              {challenge.description}
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border bg-muted/40 p-3">
                <p className="mb-1 text-xs font-semibold uppercase text-muted-foreground">
                  Example input
                </p>
                <code className="font-mono text-sm">{challenge.exampleInput}</code>
              </div>
              <div className="rounded-lg border bg-muted/40 p-3">
                <p className="mb-1 text-xs font-semibold uppercase text-muted-foreground">
                  Expected output
                </p>
                <code className="font-mono text-sm">
                  {challenge.exampleOutput}
                </code>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Lightbulb className="h-4 w-4 text-amber-500" /> Hints
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {challenge.hints.slice(0, revealedHints).map((hint, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-sm"
              >
                <span className="font-semibold">Hint {i + 1}:</span> {hint}
              </motion.div>
            ))}
            {revealedHints < challenge.hints.length && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setRevealedHints((n) => n + 1)}
              >
                <Lightbulb className="h-4 w-4" />
                Reveal hint ({revealedHints}/{challenge.hints.length})
              </Button>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Starter code</CardTitle>
          </CardHeader>
          <CardContent>
            <CodeBlock code={challenge.starterCode} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center justify-between space-y-0">
            <CardTitle className="flex items-center gap-2 text-base">
              <Eye className="h-4 w-4" /> Solution
            </CardTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowSolution((v) => !v)}
            >
              {showSolution ? "Hide" : "Show"}
            </Button>
          </CardHeader>
          {showSolution && (
            <CardContent className="space-y-3">
              <CodeBlock code={challenge.solution} />
              <div className="rounded-lg border bg-muted/40 p-3 text-sm text-muted-foreground">
                {challenge.solutionExplanation}
              </div>
            </CardContent>
          )}
        </Card>

        <Button
          size="lg"
          variant={isDone ? "secondary" : "gradient"}
          className={cn("w-full", isDone && "cursor-default")}
          onClick={markDone}
          disabled={isDone}
        >
          <CheckCircle2 className="h-5 w-5" />
          {isDone ? "Completed" : "Mark as solved"}
        </Button>
      </div>
    </div>
  );
}

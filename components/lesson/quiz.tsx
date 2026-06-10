"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, X, ArrowRight, RotateCcw } from "lucide-react";
import type { QuizQuestion } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { CodeBlock } from "@/components/code-block";
import { cn } from "@/lib/utils";

interface QuizProps {
  questions: QuizQuestion[];
  onComplete: (scorePercent: number) => void;
}

function isCorrect(q: QuizQuestion, selected: number | null, text: string) {
  if (q.type === "fill-blank") {
    return (
      text.trim().toLowerCase() === String(q.answer).trim().toLowerCase()
    );
  }
  return selected === q.answer;
}

export function Quiz({ questions, onComplete }: QuizProps) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [text, setText] = useState("");
  const [checked, setChecked] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const q = questions[index];
  const total = questions.length;
  const correct = checked && isCorrect(q, selected, text);

  const check = () => {
    if (checked) return;
    if (q.type === "fill-blank" && text.trim() === "") return;
    if (q.type !== "fill-blank" && selected === null) return;
    const wasCorrect = isCorrect(q, selected, text);
    if (wasCorrect) setCorrectCount((c) => c + 1);
    setChecked(true);
  };

  const next = () => {
    if (index + 1 >= total) {
      setFinished(true);
      const score = Math.round((correctCount / total) * 100);
      onComplete(score);
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
    setText("");
    setChecked(false);
  };

  const restart = () => {
    setIndex(0);
    setSelected(null);
    setText("");
    setChecked(false);
    setCorrectCount(0);
    setFinished(false);
  };

  if (finished) {
    const score = Math.round((correctCount / total) * 100);
    return (
      <div className="rounded-xl border bg-card p-6 text-center">
        <div className="mb-2 text-4xl">{score >= 80 ? "🎉" : score >= 50 ? "👍" : "📚"}</div>
        <h3 className="text-xl font-bold">Quiz complete!</h3>
        <p className="mt-1 text-muted-foreground">
          You scored {correctCount}/{total} ({score}%)
        </p>
        <Button variant="outline" className="mt-4" onClick={restart}>
          <RotateCcw className="h-4 w-4" /> Retry quiz
        </Button>
      </div>
    );
  }

  return (
    <div className="rounded-xl border bg-card p-6">
      <div className="mb-4 flex items-center justify-between text-sm text-muted-foreground">
        <span>
          Question {index + 1} of {total}
        </span>
        <span className="capitalize">{q.type.replace("-", " ")}</span>
      </div>
      <Progress value={((index + (checked ? 1 : 0)) / total) * 100} className="mb-5 h-2" />

      <AnimatePresence mode="wait">
        <motion.div
          key={q.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
        >
          <p className="mb-4 text-lg font-medium">{q.prompt}</p>
          {q.code && <CodeBlock code={q.code} className="mb-4" />}

          {q.type === "fill-blank" ? (
            <Input
              value={text}
              disabled={checked}
              placeholder="Type your answer…"
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && check()}
              className={cn(
                checked &&
                  (correct
                    ? "border-emerald-500 ring-1 ring-emerald-500"
                    : "border-destructive ring-1 ring-destructive"),
              )}
            />
          ) : (
            <div className="grid gap-2.5">
              {q.options?.map((opt, i) => {
                const isPicked = selected === i;
                const isAnswer = q.answer === i;
                return (
                  <button
                    key={i}
                    disabled={checked}
                    onClick={() => setSelected(i)}
                    className={cn(
                      "flex items-center justify-between rounded-lg border p-3.5 text-left text-sm transition-colors",
                      !checked && isPicked && "border-go-cyan bg-go-cyan/10",
                      !checked && !isPicked && "hover:bg-accent",
                      checked && isAnswer && "border-emerald-500 bg-emerald-500/10",
                      checked &&
                        isPicked &&
                        !isAnswer &&
                        "border-destructive bg-destructive/10",
                    )}
                  >
                    <span>{opt}</span>
                    {checked && isAnswer && (
                      <Check className="h-4 w-4 text-emerald-500" />
                    )}
                    {checked && isPicked && !isAnswer && (
                      <X className="h-4 w-4 text-destructive" />
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {checked && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className={cn(
                "mt-4 rounded-lg border p-4 text-sm",
                correct
                  ? "border-emerald-500/30 bg-emerald-500/10"
                  : "border-amber-500/30 bg-amber-500/10",
              )}
            >
              <p className="mb-1 font-semibold">
                {correct ? "Correct! ✅" : "Not quite. ❌"}
              </p>
              <p className="text-muted-foreground">{q.explanation}</p>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="mt-5 flex justify-end">
        {!checked ? (
          <Button onClick={check}>Check answer</Button>
        ) : (
          <Button onClick={next} variant="gradient">
            {index + 1 >= total ? "Finish quiz" : "Next question"}
            <ArrowRight className="h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
}

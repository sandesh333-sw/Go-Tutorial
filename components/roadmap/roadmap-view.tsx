"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2, Circle, Lock, Star } from "lucide-react";
import { roadmapSections, modules, getModuleLessons } from "@/data";
import { Icon } from "@/components/icon";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  useStore,
  selectModuleProgress,
  selectIsLessonUnlocked,
} from "@/store/use-store";
import { useHydrated } from "@/hooks/use-hydrated";
import { cn } from "@/lib/utils";

export function RoadmapView() {
  const hydrated = useHydrated();
  const state = useStore();

  return (
    <div className="space-y-12">
      {roadmapSections.map((section) => (
        <section key={section.id}>
          <div className="mb-5">
            <h2 className="text-2xl font-bold tracking-tight">
              {section.title}
            </h2>
            <p className="text-muted-foreground">{section.description}</p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {section.moduleIds.map((moduleId) => {
              const mod = modules.find((m) => m.id === moduleId);
              if (!mod) return null;
              const lessons = getModuleLessons(moduleId);
              const progress = hydrated
                ? selectModuleProgress(state, moduleId)
                : 0;
              const done = Math.round(progress * lessons.length);

              return (
                <motion.div
                  key={moduleId}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col rounded-2xl border bg-card p-5 shadow-sm"
                >
                  <div className="mb-3 flex items-center gap-3">
                    <span
                      className="grid h-11 w-11 place-items-center rounded-xl text-white"
                      style={{ backgroundColor: mod.color }}
                    >
                      <Icon name={mod.icon} className="h-6 w-6" />
                    </span>
                    <div>
                      <h3 className="font-bold leading-tight">{mod.title}</h3>
                      <Badge variant="outline" className="mt-0.5 capitalize">
                        {mod.difficulty}
                      </Badge>
                    </div>
                  </div>
                  <p className="mb-3 text-sm text-muted-foreground">
                    {mod.description}
                  </p>

                  <div className="mb-3">
                    <div className="mb-1 flex justify-between text-xs text-muted-foreground">
                      <span>
                        {done}/{lessons.length} lessons
                      </span>
                      <span>{Math.round(progress * 100)}%</span>
                    </div>
                    <Progress value={progress * 100} className="h-2" />
                  </div>

                  <ul className="mt-auto space-y-1">
                    {lessons.map((lesson) => {
                      const lp = state.lessonProgress[lesson.id];
                      const isComplete = hydrated && lp?.completed;
                      const unlocked = hydrated
                        ? selectIsLessonUnlocked(state, lesson.id)
                        : lesson.id === lessons[0]?.id;
                      const content = (
                        <div
                          className={cn(
                            "flex items-center gap-2 rounded-lg px-2.5 py-2 text-sm transition-colors",
                            unlocked
                              ? "hover:bg-accent"
                              : "cursor-not-allowed opacity-60",
                          )}
                        >
                          {isComplete ? (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                          ) : unlocked ? (
                            <Circle className="h-4 w-4 shrink-0 text-muted-foreground" />
                          ) : (
                            <Lock className="h-4 w-4 shrink-0 text-muted-foreground" />
                          )}
                          <span className="flex-1 truncate">{lesson.title}</span>
                          {lesson.challenge && (
                            <Star className="h-3.5 w-3.5 shrink-0 text-amber-500" />
                          )}
                        </div>
                      );
                      return unlocked ? (
                        <li key={lesson.id}>
                          <Link href={`/lessons/${lesson.id}`}>{content}</Link>
                        </li>
                      ) : (
                        <li key={lesson.id}>{content}</li>
                      );
                    })}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}

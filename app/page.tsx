"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Trophy,
  Flame,
  Zap,
  Map,
  Code2,
  Brain,
  Sparkles,
  CheckCircle2,
  Github,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { Icon } from "@/components/icon";
import { modules } from "@/data";
import {
  totalLessons,
  totalQuizQuestions,
  totalChallenges,
} from "@/data";
import { achievements } from "@/data";

const features = [
  {
    icon: Map,
    title: "Visual Roadmap",
    desc: "A guided path from Hello World to concurrency and real projects.",
  },
  {
    icon: Brain,
    title: "Interactive Quizzes",
    desc: "Multiple-choice, fill-in-the-blank, and code-prediction questions.",
  },
  {
    icon: Code2,
    title: "Coding Challenges",
    desc: "Hands-on problems with hints, examples, and full solutions.",
  },
  {
    icon: Zap,
    title: "XP & Levels",
    desc: "Earn experience, climb levels, and rank up as a Gopher.",
  },
  {
    icon: Flame,
    title: "Daily Streaks",
    desc: "Build a habit with streaks and a daily challenge bonus.",
  },
  {
    icon: Trophy,
    title: "50+ Achievements",
    desc: "Unlock badges as you master each milestone.",
  },
];

const stats = [
  { value: `${totalLessons}+`, label: "Lessons" },
  { value: `${totalQuizQuestions}+`, label: "Quiz questions" },
  { value: `${totalChallenges}+`, label: "Coding challenges" },
  { value: `${achievements.length}+`, label: "Achievements" },
];

export default function LandingPage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-60" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-go-cyan/20 blur-[120px]" />

      {/* Nav */}
      <header className="relative z-10">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2 font-bold">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-go-cyan to-violet-500 text-lg">
              🐹
            </span>
            <span className="text-lg">GoQuest</span>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link href="/dashboard">
              <Button variant="gradient" size="sm">
                Open App <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative z-10 container flex flex-col items-center pt-16 pb-20 text-center sm:pt-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-5 inline-flex items-center gap-2 rounded-full border bg-card/60 px-4 py-1.5 text-sm backdrop-blur"
        >
          <Sparkles className="h-4 w-4 text-go-cyan" />
          Learn Go the fun way — no signup required
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="max-w-3xl text-balance text-4xl font-extrabold tracking-tight sm:text-6xl"
        >
          Master <span className="text-gradient">Go</span> through a gamified
          quest
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-5 max-w-2xl text-lg text-muted-foreground"
        >
          Duolingo meets LeetCode for the Go programming language. Interactive
          lessons, quizzes, and coding challenges with XP, streaks, and
          achievements — all saved right in your browser.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <Link href="/dashboard">
            <Button size="lg" variant="gradient">
              Start learning free <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
          <Link href="/roadmap">
            <Button size="lg" variant="outline">
              <Map className="h-5 w-5" /> Explore the roadmap
            </Button>
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-14 grid w-full max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4"
        >
          {stats.map((s) => (
            <div
              key={s.label}
              className="rounded-2xl border bg-card/60 p-4 backdrop-blur"
            >
              <div className="text-3xl font-extrabold text-gradient">
                {s.value}
              </div>
              <div className="text-sm text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Features */}
      <section className="relative z-10 border-t bg-card/30 py-20 backdrop-blur">
        <div className="container">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Everything you need to learn Go
            </h2>
            <p className="mt-3 text-muted-foreground">
              A complete, polished learning experience — and it's all free.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
                className="rounded-2xl border bg-card p-6 shadow-sm transition-transform hover:-translate-y-1"
              >
                <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-go-cyan/20 to-violet-500/20 text-go-cyan">
                  <f.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-1 text-lg font-semibold">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Curriculum preview */}
      <section className="relative z-10 py-20">
        <div className="container">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              A complete Go curriculum
            </h2>
            <p className="mt-3 text-muted-foreground">
              {modules.length} modules covering every major Go concept.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {modules.map((m, i) => (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.25, delay: i * 0.03 }}
                className="flex items-center gap-3 rounded-xl border bg-card p-4"
              >
                <span
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-lg text-white"
                  style={{ backgroundColor: m.color }}
                >
                  <Icon name={m.icon} className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="truncate font-semibold">{m.title}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {m.lessonIds.length} lessons · {m.difficulty}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 pb-24">
        <div className="container">
          <div className="relative overflow-hidden rounded-3xl border bg-gradient-to-br from-go-cyan/15 via-card to-violet-500/15 p-10 text-center sm:p-16">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Ready to begin your quest?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
              Jump in now. Your progress is saved automatically in your browser —
              no account, no email, no friction.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              {[
                "100% free",
                "No signup",
                "Works offline",
                "Open curriculum",
              ].map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center gap-1.5 rounded-full border bg-card/60 px-3 py-1 text-sm backdrop-blur"
                >
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" /> {t}
                </span>
              ))}
            </div>
            <Link href="/dashboard" className="mt-8 inline-block">
              <Button size="lg" variant="gradient">
                Start your first lesson <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t py-8">
        <div className="container flex flex-col items-center justify-between gap-4 text-sm text-muted-foreground sm:flex-row">
          <div className="flex items-center gap-2">
            <span>🐹</span>
            <span>GoQuest — built with Next.js & Tailwind CSS</span>
          </div>
          <a
            href="https://go.dev"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-foreground"
          >
            <Github className="h-4 w-4" /> Learn more about Go
          </a>
        </div>
      </footer>
    </div>
  );
}

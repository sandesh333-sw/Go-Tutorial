# GoQuest 🚀

A gamified, interactive platform for learning the Go programming language — from beginner to advanced. Think Duolingo × Codecademy × LeetCode × roadmap.sh, built as a fully client-side Next.js 15 app.

## Features

- 🎯 **Visual Learning Roadmap** covering 11 modules from "Introduction to Go" to "Real Projects"
- 📚 **56 Lessons** with theory, interactive quizzes, and coding challenges
- 🧠 **220+ Quiz Questions** (multiple-choice, fill-in-the-blank, code prediction)
- 💻 **23 Coding Challenges** with hints, examples, and solution explanations
- 🏆 **52 Achievements** & unlockable badges
- 🔥 **Learning Streaks**, daily goals, and daily challenges
- ⭐ **XP & Levels** with progress tracking and completion certificates
- 📊 **Progress Analytics** dashboard
- 🎉 **Confetti animations** on milestones
- 🌗 **Dark / Light mode**
- 📱 **Fully responsive**

All progress is stored locally in your browser via `localStorage` — no backend, no sign-up.

## Tech Stack

Next.js 15 (App Router) · TypeScript · Tailwind CSS · shadcn/ui · Framer Motion · Lucide React · Zustand · next-themes · canvas-confetti

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy on Vercel

1. Push this repository to GitHub.
2. Import the repo into [Vercel](https://vercel.com/new).
3. Keep the defaults (Framework preset: **Next.js**) and click **Deploy**.

No environment variables are required.

## Project Structure

```
app/          App Router pages
components/    UI + feature components
data/         Curriculum, lessons, challenges, achievements
hooks/        Reusable React hooks
lib/          Utilities (xp math, helpers)
store/        Zustand store (localStorage persisted)
types/        Shared TypeScript types
public/       Static assets
```

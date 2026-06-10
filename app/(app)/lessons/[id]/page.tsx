import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { lessons, getLesson } from "@/data";
import { LessonView } from "@/components/lesson/lesson-view";

export function generateStaticParams() {
  return lessons.map((l) => ({ id: l.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const lesson = getLesson(id);
  return {
    title: lesson?.title ?? "Lesson",
    description: lesson?.summary,
  };
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const lesson = getLesson(id);
  if (!lesson) notFound();
  return <LessonView lessonId={id} />;
}

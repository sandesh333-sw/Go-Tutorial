import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { challenges, getChallenge } from "@/data";
import { ChallengeView } from "@/components/challenge/challenge-view";
import { Button } from "@/components/ui/button";

export function generateStaticParams() {
  return challenges.map((c) => ({ id: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const challenge = getChallenge(id);
  return {
    title: challenge ? `${challenge.title} · Challenge` : "Challenge",
    description: challenge?.description,
  };
}

export default async function ChallengePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const challenge = getChallenge(id);
  if (!challenge) notFound();

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <Link
        href="/challenges"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> All challenges
      </Link>
      <ChallengeView challenge={challenge} />
      <div className="flex justify-center pt-4">
        <Link href={`/lessons/${challenge.lessonId}`}>
          <Button variant="ghost">Review the related lesson →</Button>
        </Link>
      </div>
    </div>
  );
}

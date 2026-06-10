import type { Metadata } from "next";
import { RoadmapView } from "@/components/roadmap/roadmap-view";

export const metadata: Metadata = {
  title: "Roadmap",
  description: "Your visual path through the Go curriculum.",
};

export default function RoadmapPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Learning Roadmap</h1>
        <p className="text-muted-foreground">
          Follow the path from beginner to advanced. Complete a lesson to unlock
          the next.
        </p>
      </div>
      <RoadmapView />
    </div>
  );
}

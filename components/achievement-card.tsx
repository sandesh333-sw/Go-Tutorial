import { Lock } from "lucide-react";
import type { Achievement } from "@/types";
import { Icon } from "@/components/icon";
import { cn } from "@/lib/utils";
import { formatDate } from "@/lib/utils";

const categoryAccent: Record<Achievement["category"], string> = {
  progress: "from-sky-500 to-cyan-400",
  mastery: "from-violet-500 to-fuchsia-500",
  streak: "from-amber-500 to-orange-500",
  challenge: "from-emerald-500 to-teal-500",
  special: "from-pink-500 to-rose-500",
};

export function AchievementCard({
  achievement,
  unlocked,
  unlockedAt,
}: {
  achievement: Achievement;
  unlocked: boolean;
  unlockedAt?: string;
}) {
  return (
    <div
      className={cn(
        "relative flex flex-col items-center rounded-xl border p-4 text-center transition-all",
        unlocked
          ? "bg-card shadow-sm hover:-translate-y-0.5 hover:shadow-md"
          : "bg-muted/30 opacity-70",
      )}
    >
      <div
        className={cn(
          "mb-3 grid h-14 w-14 place-items-center rounded-2xl text-white",
          unlocked
            ? `bg-gradient-to-br ${categoryAccent[achievement.category]}`
            : "bg-muted text-muted-foreground",
        )}
      >
        {unlocked ? (
          <Icon name={achievement.icon} className="h-7 w-7" />
        ) : (
          <Lock className="h-6 w-6" />
        )}
      </div>
      <p className="text-sm font-semibold leading-tight">{achievement.title}</p>
      <p className="mt-1 text-xs text-muted-foreground">
        {achievement.description}
      </p>
      <div className="mt-2 text-xs font-medium text-amber-500">
        +{achievement.xp} XP
      </div>
      {unlocked && unlockedAt && (
        <div className="mt-1 text-[10px] text-muted-foreground/70">
          {formatDate(unlockedAt)}
        </div>
      )}
    </div>
  );
}

import type { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string | number;
  hint?: string;
  accent?: string;
  className?: string;
}

export function StatCard({
  icon: IconCmp,
  label,
  value,
  hint,
  accent = "text-go-cyan",
  className,
}: StatCardProps) {
  return (
    <Card className={cn("overflow-hidden", className)}>
      <CardContent className="flex items-center gap-4 p-5">
        <div
          className={cn(
            "grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-muted",
            accent,
          )}
        >
          <IconCmp className="h-6 w-6" />
        </div>
        <div className="min-w-0">
          <div className="text-2xl font-bold leading-tight">{value}</div>
          <div className="truncate text-sm text-muted-foreground">{label}</div>
          {hint && (
            <div className="truncate text-xs text-muted-foreground/70">
              {hint}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

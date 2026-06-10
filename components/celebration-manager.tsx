"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Trophy, Star, PartyPopper } from "lucide-react";
import { useStore } from "@/store/use-store";
import { useConfetti } from "@/hooks/use-confetti";
import { Icon } from "@/components/icon";

export function CelebrationManager() {
  const celebration = useStore((s) => s.celebrations[0]);
  const dismiss = useStore((s) => s.dismissCelebration);
  const { fire, celebrate } = useConfetti();

  useEffect(() => {
    if (!celebration) return;
    if (celebration.type === "level") {
      celebrate();
    } else if (celebration.type === "achievement") {
      fire({ particleCount: 160, spread: 100 });
    } else {
      fire();
    }
    const timer = setTimeout(dismiss, 3800);
    return () => clearTimeout(timer);
  }, [celebration, fire, celebrate, dismiss]);

  return (
    <div className="pointer-events-none fixed inset-x-0 top-20 z-[60] flex justify-center px-4">
      <AnimatePresence>
        {celebration && (
          <motion.div
            key={celebration.title + celebration.description}
            initial={{ opacity: 0, y: -30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 22 }}
            className="pointer-events-auto flex items-center gap-3 rounded-2xl border bg-card/95 px-5 py-3 shadow-2xl backdrop-blur"
            onClick={dismiss}
            role="status"
          >
            <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-go-cyan to-violet-500 text-white">
              {celebration.type === "level" ? (
                <Star className="h-6 w-6" />
              ) : celebration.type === "achievement" ? (
                celebration.achievement ? (
                  <Icon name={celebration.achievement.icon} className="h-6 w-6" />
                ) : (
                  <Trophy className="h-6 w-6" />
                )
              ) : (
                <PartyPopper className="h-6 w-6" />
              )}
            </span>
            <div>
              <p className="text-sm font-bold">{celebration.title}</p>
              <p className="text-xs text-muted-foreground">
                {celebration.description}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

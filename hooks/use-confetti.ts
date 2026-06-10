"use client";

import { useCallback } from "react";
import confetti from "canvas-confetti";
import { useStore } from "@/store/use-store";

export function useConfetti() {
  const enabled = useStore((s) => s.settings.confettiEnabled);

  const fire = useCallback(
    (options?: confetti.Options) => {
      if (!enabled) return;
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#00ADD8", "#5DC9E2", "#22c55e", "#a855f7", "#f59e0b"],
        ...options,
      });
    },
    [enabled],
  );

  const celebrate = useCallback(() => {
    if (!enabled) return;
    const end = Date.now() + 800;
    const frame = () => {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ["#00ADD8", "#22c55e", "#a855f7"],
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ["#5DC9E2", "#f59e0b", "#ec4899"],
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    };
    frame();
  }, [enabled]);

  return { fire, celebrate };
}

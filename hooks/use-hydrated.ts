"use client";

import { useEffect, useState } from "react";
import { useStore } from "@/store/use-store";

/**
 * Returns true once the persisted Zustand store has rehydrated from
 * localStorage. Use it to avoid hydration mismatches between server and client.
 */
export function useHydrated(): boolean {
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    // If already hydrated (e.g. fast refresh), reflect immediately.
    if (useStore.persist.hasHydrated()) {
      setHydrated(true);
    }
    const unsub = useStore.persist.onFinishHydration(() => setHydrated(true));
    return () => unsub();
  }, []);

  return hydrated;
}

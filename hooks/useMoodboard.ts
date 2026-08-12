"use client";

import { useCallback, useEffect, useState } from "react";
import {
  clearPinnedIds,
  readPinnedIds,
  writePinnedIds,
} from "@/lib/moodboard-store";

export function useMoodboard(destinationId: string) {
  const [pinnedIds, setPinnedIds] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setPinnedIds(readPinnedIds(destinationId));
    setHydrated(true);
  }, [destinationId]);

  const persist = useCallback(
    (ids: string[]) => {
      setPinnedIds(ids);
      writePinnedIds(destinationId, ids);
    },
    [destinationId],
  );

  const isPinned = useCallback(
    (itemId: string) => pinnedIds.includes(itemId),
    [pinnedIds],
  );

  const toggle = useCallback(
    (itemId: string) => {
      persist(
        pinnedIds.includes(itemId)
          ? pinnedIds.filter((id) => id !== itemId)
          : [...pinnedIds, itemId],
      );
    },
    [persist, pinnedIds],
  );

  const clear = useCallback(() => {
    setPinnedIds([]);
    clearPinnedIds(destinationId);
  }, [destinationId]);

  return { pinnedIds, isPinned, toggle, clear, hydrated, count: pinnedIds.length };
}

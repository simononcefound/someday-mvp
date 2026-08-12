"use client";

import { useCallback, useSyncExternalStore } from "react";
import {
  clearPinnedIds,
  readPinnedIds,
  writePinnedIds,
} from "@/lib/moodboard-store";

function subscribe(destinationId: string, onStoreChange: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key === `someday:moodboard:${destinationId}`) onStoreChange();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(`someday:moodboard:${destinationId}`, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(
      `someday:moodboard:${destinationId}`,
      onStoreChange,
    );
  };
}

function emit(destinationId: string) {
  window.dispatchEvent(new Event(`someday:moodboard:${destinationId}`));
}

export function useMoodboard(destinationId: string) {
  const pinnedIds = useSyncExternalStore(
    (onStoreChange) => subscribe(destinationId, onStoreChange),
    () => readPinnedIds(destinationId),
    (): string[] => [],
  );

  const hydrated = useSyncExternalStore(
    () => () => undefined,
    () => true,
    () => false,
  );

  const persist = useCallback(
    (ids: string[]) => {
      writePinnedIds(destinationId, ids);
      emit(destinationId);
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
          ? pinnedIds.filter((id: string) => id !== itemId)
          : [...pinnedIds, itemId],
      );
    },
    [persist, pinnedIds],
  );

  const clear = useCallback(() => {
    clearPinnedIds(destinationId);
    emit(destinationId);
  }, [destinationId]);

  return {
    pinnedIds,
    isPinned,
    toggle,
    clear,
    hydrated,
    count: pinnedIds.length,
  };
}

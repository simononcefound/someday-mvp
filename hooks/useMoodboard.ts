"use client";

import { useCallback, useSyncExternalStore } from "react";
import {
  clearPinnedIds,
  readPinnedIds,
  writePinnedIds,
} from "@/lib/moodboard-store";

const EMPTY_IDS: string[] = [];

const snapshotCache = new Map<string, { raw: string | null; ids: string[] }>();

function getClientSnapshot(destinationId: string): string[] {
  const storageKey = `someday:moodboard:${destinationId}`;
  const raw =
    typeof window === "undefined" ? null : window.localStorage.getItem(storageKey);
  const cached = snapshotCache.get(destinationId);
  if (cached && cached.raw === raw) return cached.ids;

  const ids = readPinnedIds(destinationId);
  snapshotCache.set(destinationId, { raw, ids });
  return ids;
}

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
  // Bust cache so the next getSnapshot sees fresh data.
  snapshotCache.delete(destinationId);
  window.dispatchEvent(new Event(`someday:moodboard:${destinationId}`));
}

export function useMoodboard(destinationId: string) {
  const pinnedIds = useSyncExternalStore(
    (onStoreChange) => subscribe(destinationId, onStoreChange),
    () => getClientSnapshot(destinationId),
    () => EMPTY_IDS,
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

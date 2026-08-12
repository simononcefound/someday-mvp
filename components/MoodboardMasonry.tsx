"use client";

import { useMemo } from "react";
import type { MoodItem } from "@/lib/types";
import { ItemCard } from "@/components/ItemCard";
import { useMoodboardContext } from "@/components/DestinationShell";

type MoodboardMasonryProps = {
  items: MoodItem[];
  accent: string;
};

export function MoodboardMasonry({ items, accent }: MoodboardMasonryProps) {
  const { isPinned, toggle } = useMoodboardContext();

  if (items.length === 0) {
    return (
      <div className="border border-dashed border-line px-6 py-16 text-center">
        <p className="font-display text-2xl">Your board is empty</p>
        <p className="mt-2 text-sm text-muted">
          Browse a category and pin images that feel like the trip.
        </p>
      </div>
    );
  }

  return (
    <div className="masonry">
      {items.map((item) => (
        <ItemCard
          key={item.id}
          item={item}
          pinned={isPinned(item.id)}
          onToggle={() => toggle(item.id)}
          accent={accent}
          variant="masonry"
        />
      ))}
    </div>
  );
}

type BoardViewProps = {
  destinationId: string;
  destinationName: string;
  accent: string;
  allItems: MoodItem[];
};

export function BoardView({
  destinationName,
  accent,
  allItems,
}: BoardViewProps) {
  const board = useMoodboardContext();

  const pinnedItems = useMemo(() => {
    const byId = new Map(allItems.map((item) => [item.id, item]));
    return board.pinnedIds
      .map((id) => byId.get(id))
      .filter((item): item is MoodItem => Boolean(item));
  }, [allItems, board.pinnedIds]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="fade-up max-w-xl">
          <p
            className="text-[11px] uppercase tracking-[0.22em]"
            style={{ color: accent }}
          >
            {destinationName}
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl">Moodboard</h1>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            {board.hydrated
              ? `${pinnedItems.length} pinned — unpin anything that no longer fits.`
              : "Loading your board…"}
          </p>
        </div>
        {board.hydrated && pinnedItems.length > 0 ? (
          <button
            type="button"
            onClick={board.clear}
            className="self-start border border-line px-4 py-2 text-sm transition hover:border-foreground/40"
          >
            Clear board
          </button>
        ) : null}
      </div>
      {board.hydrated ? (
        <MoodboardMasonry items={pinnedItems} accent={accent} />
      ) : (
        <div className="h-40 animate-pulse bg-surface/60" />
      )}
    </div>
  );
}

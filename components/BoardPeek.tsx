"use client";

import Link from "next/link";
import type { Destination } from "@/lib/types";
import { PhotoStack } from "@/components/PhotoStack";
import { useMoodboardContext } from "@/components/DestinationShell";

type BoardPeekProps = {
  destination: Destination;
  accent: string;
};

export function BoardPeek({ destination, accent }: BoardPeekProps) {
  const {
    pinnedIds,
    hydrated,
    catching,
    selectingBoard,
    triggerBoardSelect,
  } = useMoodboardContext();

  const pinnedItems = destination.items.filter((item) =>
    pinnedIds.includes(item.id),
  );
  const preview = pinnedItems.slice(-6).map((item) => ({
    id: item.id,
    image: item.image,
    title: item.title,
  }));

  return (
    <section className="overflow-hidden rounded-3xl border border-line/80 bg-background/50 p-5 sm:p-6">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 flex-1">
          <p
            className="text-[11px] uppercase tracking-[0.2em]"
            style={{ color: accent }}
          >
            Your pile
          </p>
          <h3 className="mt-1 font-display text-2xl sm:text-3xl">Moodboard</h3>
          <p className="mt-1 text-sm text-muted">
            {hydrated
              ? pinnedItems.length === 0
                ? "Nothing pinned yet — it’ll look like a tossed stack of prints."
                : `${pinnedItems.length} prints in the pile`
              : "Loading board…"}
          </p>
          <Link
            href={`/d/${destination.id}/board`}
            onClick={triggerBoardSelect}
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-line bg-foreground px-4 py-2 text-sm text-background transition hover:opacity-90"
          >
            Open moodboard
            <span aria-hidden>→</span>
          </Link>
        </div>

        <Link
          href={`/d/${destination.id}/board`}
          onClick={triggerBoardSelect}
          className="board-peek-stack mx-auto block shrink-0 sm:mx-0"
          aria-label="Open moodboard"
        >
          <PhotoStack
            photos={preview}
            variant={preview.length > 3 ? "pile" : "fan"}
            size="lg"
            max={5}
            totalCount={pinnedItems.length}
            catching={catching}
            selected={selectingBoard}
            emptyLabel="Tap stars to start a pile"
          />
        </Link>
      </div>
    </section>
  );
}

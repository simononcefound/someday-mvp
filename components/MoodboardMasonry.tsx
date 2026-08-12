"use client";

import { useEffect, useMemo, useState } from "react";
import type { MoodItem } from "@/lib/types";
import { collageMinHeight, collagePose } from "@/lib/pile-layout";
import { PinButton } from "@/components/PinButton";
import { useMoodboardContext } from "@/components/DestinationShell";

type CollageBoardProps = {
  items: MoodItem[];
  accent: string;
  animateIn?: boolean;
};

export function CollageBoard({
  items,
  accent,
  animateIn = true,
}: CollageBoardProps) {
  const { isPinned, toggle } = useMoodboardContext();
  const [ready, setReady] = useState(!animateIn);

  useEffect(() => {
    if (!animateIn) return;
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, [animateIn, items.length]);

  if (items.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-line px-6 py-16 text-center">
        <p className="font-display text-2xl">Your pile is empty</p>
        <p className="mt-2 text-sm text-muted">
          Browse a category and tap images — they’ll flutter onto the board.
        </p>
      </div>
    );
  }

  return (
    <div
      className={`collage-board relative mx-auto w-full max-w-lg sm:max-w-2xl ${ready ? "is-ready" : ""}`}
      style={{ minHeight: collageMinHeight(items.length) }}
    >
      {items.map((item, index) => {
        const pose = collagePose(index);
        return (
          <article
            key={item.id}
            className="collage-card group absolute"
            style={{
              left: pose.left,
              top: pose.top,
              width: pose.width,
              zIndex: pose.z,
              ["--card-rot" as string]: `${pose.rotate}deg`,
              ["--card-i" as string]: String(index),
            }}
          >
            <div className="polaroid-sheet relative overflow-hidden rounded-2xl bg-white p-1.5 shadow-[0_14px_36px_rgba(28,26,22,0.22)] ring-1 ring-black/5 transition duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_22px_44px_rgba(28,26,22,0.28)]">
              <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-2.5">
                  <div className="min-w-0">
                    <h3 className="truncate font-display text-base text-white sm:text-lg">
                      {item.title}
                    </h3>
                    {item.source ? (
                      <p className="text-[10px] uppercase tracking-[0.14em] text-white/65">
                        {item.source}
                      </p>
                    ) : null}
                  </div>
                  <div className="pointer-events-auto shrink-0">
                    <PinButton
                      pinned={isPinned(item.id)}
                      onToggle={() => toggle(item.id)}
                      accent={accent}
                    />
                  </div>
                </div>
              </div>
            </div>
          </article>
        );
      })}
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
    <div className="space-y-6 sm:space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="fade-up max-w-xl">
          <p
            className="text-[11px] uppercase tracking-[0.22em]"
            style={{ color: accent }}
          >
            {destinationName}
          </p>
          <h1 className="mt-2 font-display text-4xl leading-none sm:text-5xl">
            Moodboard
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            {board.hydrated
              ? pinnedItems.length === 0
                ? "Nothing in the pile yet — pin something that feels like the trip."
                : `${pinnedItems.length} in the pile — a tossed collage, not a grid.`
              : "Shuffling your pile…"}
          </p>
        </div>
        {board.hydrated && pinnedItems.length > 0 ? (
          <button
            type="button"
            onClick={board.clear}
            className="self-start rounded-full border border-line bg-background/70 px-4 py-2 text-sm backdrop-blur-sm transition hover:border-foreground/40"
          >
            Clear pile
          </button>
        ) : null}
      </div>
      {board.hydrated ? (
        <CollageBoard items={pinnedItems} accent={accent} />
      ) : (
        <div className="h-56 animate-pulse rounded-3xl bg-surface/60" />
      )}
    </div>
  );
}

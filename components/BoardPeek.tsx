"use client";

import Image from "next/image";
import Link from "next/link";
import type { Destination } from "@/lib/types";
import { useMoodboardContext } from "@/components/DestinationShell";

type BoardPeekProps = {
  destination: Destination;
  accent: string;
};

export function BoardPeek({ destination, accent }: BoardPeekProps) {
  const { pinnedIds, hydrated } = useMoodboardContext();
  const pinnedItems = destination.items.filter((item) =>
    pinnedIds.includes(item.id),
  );
  const preview = pinnedItems.slice(0, 6);

  return (
    <section className="border border-line bg-background/40 p-5 sm:p-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h3 className="font-display text-2xl">Moodboard</h3>
          <p className="mt-1 text-sm text-muted">
            {hydrated
              ? pinnedItems.length === 0
                ? "Nothing pinned yet."
                : `${pinnedItems.length} pinned`
              : "Loading board…"}
          </p>
        </div>
        <Link
          href={`/d/${destination.id}/board`}
          className="text-sm underline-offset-4 hover:underline"
          style={{ color: accent }}
        >
          Open full board
        </Link>
      </div>
      {preview.length > 0 ? (
        <div className="mt-5 grid grid-cols-3 gap-2 sm:grid-cols-6">
          {preview.map((item) => (
            <div key={item.id} className="relative aspect-square overflow-hidden">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="120px"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      ) : null}
    </section>
  );
}

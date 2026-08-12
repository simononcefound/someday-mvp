"use client";

import Image from "next/image";
import type { MoodItem } from "@/lib/types";
import { PinButton } from "@/components/PinButton";

type ItemCardProps = {
  item: MoodItem;
  pinned: boolean;
  onToggle: () => void;
  accent: string;
  variant?: "grid" | "masonry";
};

export function ItemCard({
  item,
  pinned,
  onToggle,
  accent,
  variant = "grid",
}: ItemCardProps) {
  return (
    <article
      className={`group relative overflow-hidden bg-surface ${
        variant === "masonry" ? "masonry-item" : "aspect-[4/5]"
      }`}
    >
      {variant === "masonry" ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={item.image}
          alt={item.title}
          className="block h-auto w-full object-cover transition duration-500 group-hover:scale-[1.02]"
        />
      ) : (
        <Image
          src={item.image}
          alt={item.title}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover transition duration-500 group-hover:scale-[1.03]"
        />
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-3.5">
        <div className="min-w-0">
          <h3 className="truncate font-display text-lg text-white sm:text-xl">
            {item.title}
          </h3>
          {item.source ? (
            <p className="mt-0.5 text-[11px] uppercase tracking-[0.16em] text-white/65">
              {item.source}
            </p>
          ) : null}
        </div>
        <div className="pointer-events-auto shrink-0">
          <PinButton pinned={pinned} onToggle={onToggle} accent={accent} />
        </div>
      </div>
    </article>
  );
}

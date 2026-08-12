"use client";

import { useRef } from "react";
import Image from "next/image";
import type { MoodItem } from "@/lib/types";
import { PinButton } from "@/components/PinButton";
import { pilePose } from "@/lib/pile-layout";

type ItemCardProps = {
  item: MoodItem;
  pinned: boolean;
  onToggle: (from: DOMRect) => void;
  accent: string;
  index?: number;
  justPinned?: boolean;
};

export function ItemCard({
  item,
  pinned,
  onToggle,
  accent,
  index = 0,
  justPinned = false,
}: ItemCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const pose = pilePose(index, { amp: 0.35 });

  return (
    <article
      ref={cardRef}
      className={`group relative ${justPinned ? "item-just-pinned" : ""}`}
      style={{ transform: `rotate(${pose.rotate * 0.45}deg)` }}
    >
      <div
        className={`relative overflow-hidden rounded-2xl bg-white p-1 shadow-[0_10px_28px_rgba(28,26,22,0.14)] ring-1 ring-black/5 transition duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_18px_36px_rgba(28,26,22,0.2)] ${
          pinned ? "item-pinned" : ""
        }`}
      >
        <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
          <Image
            src={item.image}
            alt={item.title}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover transition duration-500 group-hover:scale-[1.04]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-3">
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
              <PinButton
                pinned={pinned}
                onToggle={() => {
                  const rect =
                    cardRef.current?.getBoundingClientRect() ??
                    new DOMRect(0, 0, 0, 0);
                  onToggle(rect);
                }}
                accent={accent}
              />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

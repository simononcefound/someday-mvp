"use client";

import type { MoodItem } from "@/lib/types";
import { ItemCard } from "@/components/ItemCard";
import { useMoodboardContext } from "@/components/DestinationShell";

type ItemGridProps = {
  items: MoodItem[];
  accent: string;
};

export function ItemGrid({ items, accent }: ItemGridProps) {
  const { isPinned, pinFromCard, lastPinnedId } = useMoodboardContext();

  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
      {items.map((item, index) => (
        <ItemCard
          key={item.id}
          item={item}
          pinned={isPinned(item.id)}
          onToggle={(from) =>
            pinFromCard({
              id: item.id,
              image: item.image,
              title: item.title,
              from,
            })
          }
          accent={accent}
          index={index}
          justPinned={lastPinnedId === item.id}
        />
      ))}
    </div>
  );
}

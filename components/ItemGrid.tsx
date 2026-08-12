"use client";

import type { MoodItem } from "@/lib/types";
import { ItemCard } from "@/components/ItemCard";
import { useMoodboardContext } from "@/components/DestinationShell";

type ItemGridProps = {
  items: MoodItem[];
  accent: string;
};

export function ItemGrid({ items, accent }: ItemGridProps) {
  const { isPinned, toggle } = useMoodboardContext();

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 lg:gap-4">
      {items.map((item) => (
        <ItemCard
          key={item.id}
          item={item}
          pinned={isPinned(item.id)}
          onToggle={() => toggle(item.id)}
          accent={accent}
        />
      ))}
    </div>
  );
}

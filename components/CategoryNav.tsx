"use client";

import Link from "next/link";
import { CATEGORIES, type CategoryId } from "@/lib/types";
import { useMoodboardContext } from "@/components/DestinationShell";
import { PhotoStack } from "@/components/PhotoStack";
import { getDestination } from "@/data/destinations";

type CategoryNavProps = {
  destinationId: string;
  active?: CategoryId | "board";
  accent: string;
};

export function CategoryNav({
  destinationId,
  active,
  accent,
}: CategoryNavProps) {
  const { triggerBoardSelect, selectingBoard, catching, pinnedIds } =
    useMoodboardContext();
  const destination = getDestination(destinationId);
  const peek =
    destination?.items
      .filter((item) => pinnedIds.includes(item.id))
      .slice(-3)
      .map((item) => ({
        id: item.id,
        image: item.image,
        title: item.title,
      })) ?? [];

  return (
    <nav className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {CATEGORIES.map((category) => {
        const isActive = active === category.id;
        return (
          <Link
            key={category.id}
            href={`/d/${destinationId}/${category.id}`}
            className="shrink-0 rounded-full border px-3.5 py-1.5 text-sm transition"
            style={
              isActive
                ? {
                    background: accent,
                    borderColor: accent,
                    color: "#f7f2e8",
                  }
                : {
                    borderColor: "var(--line)",
                    background:
                      "color-mix(in srgb, var(--background) 70%, transparent)",
                  }
            }
          >
            {category.label}
          </Link>
        );
      })}
      <Link
        href={`/d/${destinationId}/board`}
        onClick={triggerBoardSelect}
        className={`board-nav-chip inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-sm transition ${
          selectingBoard ? "board-chip-select" : ""
        } ${catching ? "board-chip-catch" : ""}`}
        style={
          active === "board"
            ? {
                background: "var(--foreground)",
                borderColor: "var(--foreground)",
                color: "var(--background)",
              }
            : {
                borderColor: "var(--line)",
                background:
                  "color-mix(in srgb, var(--background) 70%, transparent)",
              }
        }
      >
        {peek.length > 0 ? (
          <PhotoStack
            photos={peek}
            variant="fan"
            size="sm"
            max={3}
            selected={selectingBoard || active === "board"}
            catching={catching}
            className="!h-7 !w-9"
          />
        ) : null}
        Moodboard
      </Link>
    </nav>
  );
}

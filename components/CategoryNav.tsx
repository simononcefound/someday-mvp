import Link from "next/link";
import { CATEGORIES, type CategoryId } from "@/lib/types";

type CategoryNavProps = {
  destinationId: string;
  active?: CategoryId | "board";
  accent: string;
};

export function CategoryNav({ destinationId, active, accent }: CategoryNavProps) {
  return (
    <nav className="flex flex-wrap gap-2">
      {CATEGORIES.map((category) => {
        const isActive = active === category.id;
        return (
          <Link
            key={category.id}
            href={`/d/${destinationId}/${category.id}`}
            className="rounded-full border px-3.5 py-1.5 text-sm transition"
            style={
              isActive
                ? {
                    background: accent,
                    borderColor: accent,
                    color: "#f7f2e8",
                  }
                : {
                    borderColor: "var(--line)",
                    background: "color-mix(in srgb, var(--background) 70%, transparent)",
                  }
            }
          >
            {category.label}
          </Link>
        );
      })}
      <Link
        href={`/d/${destinationId}/board`}
        className="rounded-full border px-3.5 py-1.5 text-sm transition"
        style={
          active === "board"
            ? {
                background: "var(--foreground)",
                borderColor: "var(--foreground)",
                color: "var(--background)",
              }
            : {
                borderColor: "var(--line)",
                background: "color-mix(in srgb, var(--background) 70%, transparent)",
              }
        }
      >
        Moodboard
      </Link>
    </nav>
  );
}

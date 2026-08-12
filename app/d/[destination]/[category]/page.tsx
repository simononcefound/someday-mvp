import { notFound } from "next/navigation";
import { CategoryNav } from "@/components/CategoryNav";
import { DestinationShell } from "@/components/DestinationShell";
import { ItemGrid } from "@/components/ItemGrid";
import {
  destinations,
  getDestination,
  getItemsByCategory,
} from "@/data/destinations";
import { CATEGORIES, type CategoryId } from "@/lib/types";

const CATEGORY_IDS = CATEGORIES.map((c) => c.id);

type PageProps = {
  params: Promise<{ destination: string; category: string }>;
};

export function generateStaticParams() {
  return destinations.flatMap((destination) =>
    CATEGORY_IDS.map((category) => ({
      destination: destination.id,
      category,
    })),
  );
}

function isCategoryId(value: string): value is CategoryId {
  return CATEGORY_IDS.includes(value as CategoryId);
}

export default async function CategoryPage({ params }: PageProps) {
  const { destination: destinationId, category } = await params;
  const destination = getDestination(destinationId);
  if (!destination || !isCategoryId(category)) notFound();

  const meta = CATEGORIES.find((c) => c.id === category)!;
  const items = getItemsByCategory(destination, category);

  return (
    <DestinationShell
      destinationId={destination.id}
      destinationName={destination.name}
      accent={destination.accent}
    >
      <div className="px-4 pb-20 sm:px-8">
        <div className="mx-auto max-w-6xl space-y-7 sm:space-y-8">
          <div className="space-y-4">
            <CategoryNav
              destinationId={destination.id}
              active={category}
              accent={destination.accent}
            />
            <div className="fade-up max-w-xl">
              <p
                className="text-[11px] uppercase tracking-[0.22em]"
                style={{ color: destination.accent }}
              >
                {destination.name}
              </p>
              <h1 className="mt-2 font-display text-4xl sm:text-5xl">
                {meta.label}
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                {meta.blurb} Tap the star — watch it flutter onto your pile.
              </p>
            </div>
          </div>
          <ItemGrid items={items} accent={destination.accent} />
        </div>
      </div>
    </DestinationShell>
  );
}

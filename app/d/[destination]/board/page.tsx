import { notFound } from "next/navigation";
import { CategoryNav } from "@/components/CategoryNav";
import { DestinationShell } from "@/components/DestinationShell";
import { BoardView } from "@/components/MoodboardMasonry";
import { destinations, getDestination } from "@/data/destinations";

type PageProps = {
  params: Promise<{ destination: string }>;
};

export function generateStaticParams() {
  return destinations.map((destination) => ({
    destination: destination.id,
  }));
}

export default async function BoardPage({ params }: PageProps) {
  const { destination: destinationId } = await params;
  const destination = getDestination(destinationId);
  if (!destination) notFound();

  return (
    <DestinationShell
      destinationId={destination.id}
      destinationName={destination.name}
      accent={destination.accent}
    >
      <div className="px-4 pb-20 sm:px-8">
        <div className="mx-auto max-w-6xl space-y-7 sm:space-y-8">
          <CategoryNav
            destinationId={destination.id}
            active="board"
            accent={destination.accent}
          />
          <BoardView
            destinationId={destination.id}
            destinationName={destination.name}
            accent={destination.accent}
            allItems={destination.items}
          />
        </div>
      </div>
    </DestinationShell>
  );
}

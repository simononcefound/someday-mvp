import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BoardPeek } from "@/components/BoardPeek";
import { CategoryNav } from "@/components/CategoryNav";
import { DestinationShell } from "@/components/DestinationShell";
import { destinations, getDestination } from "@/data/destinations";
import { CATEGORIES } from "@/lib/types";

type PageProps = {
  params: Promise<{ destination: string }>;
};

export function generateStaticParams() {
  return destinations.map((destination) => ({
    destination: destination.id,
  }));
}

export default async function DestinationPage({ params }: PageProps) {
  const { destination: destinationId } = await params;
  const destination = getDestination(destinationId);
  if (!destination) notFound();

  return (
    <DestinationShell
      destinationId={destination.id}
      destinationName={destination.name}
      accent={destination.accent}
    >
      <div className="px-5 pb-16 sm:px-8">
        <section className="relative mx-auto max-w-6xl overflow-hidden">
          <div className="relative aspect-[16/10] min-h-[280px] w-full sm:aspect-[21/9]">
            <Image
              src={destination.heroImage}
              alt={destination.name}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            <div className="hero-scrim absolute inset-0" />
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
              <p className="mb-2 text-[11px] uppercase tracking-[0.22em] text-white/70">
                Destination
              </p>
              <h1 className="font-display text-4xl text-white sm:text-6xl">
                {destination.name}
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
                {destination.tagline}
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto mt-8 max-w-6xl space-y-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl">
                Build the board
              </h2>
              <p className="mt-1 text-sm text-muted">
                Start with vibe, then fill in experiences, food, and stays.
              </p>
            </div>
            <CategoryNav
              destinationId={destination.id}
              accent={destination.accent}
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIES.map((category) => (
              <Link
                key={category.id}
                href={`/d/${destination.id}/${category.id}`}
                className="group border border-line bg-background/50 p-5 transition hover:border-foreground/25"
              >
                <p
                  className="text-[11px] uppercase tracking-[0.2em]"
                  style={{ color: destination.accent }}
                >
                  {category.label}
                </p>
                <p className="mt-3 font-display text-xl leading-snug">
                  {category.blurb}
                </p>
                <p className="mt-4 text-sm text-muted transition group-hover:text-foreground">
                  Browse →
                </p>
              </Link>
            ))}
          </div>

          <BoardPeek destination={destination} accent={destination.accent} />
        </section>
      </div>
    </DestinationShell>
  );
}

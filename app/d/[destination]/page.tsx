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
      <div className="pb-20">
        <section className="relative w-full overflow-hidden">
          <div className="relative min-h-[58vh] w-full sm:min-h-[52vh] sm:aspect-[21/9]">
            <Image
              src={destination.heroImage}
              alt={destination.name}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            <div className="hero-scrim absolute inset-0" />
            <div className="absolute inset-x-0 bottom-0 px-4 pb-6 sm:px-8 sm:pb-8">
              <p className="mb-2 text-[11px] uppercase tracking-[0.22em] text-white/70">
                Destination
              </p>
              <h1 className="font-display text-5xl leading-none text-white sm:text-6xl">
                {destination.name}
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
                {destination.tagline}
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto mt-6 max-w-6xl space-y-7 px-4 sm:mt-8 sm:space-y-8 sm:px-8">
          <div className="space-y-4">
            <div>
              <h2 className="font-display text-2xl sm:text-3xl">
                Build the board
              </h2>
              <p className="mt-1 text-sm text-muted">
                Start with vibe, then toss in experiences, food, and stays.
              </p>
            </div>
            <CategoryNav
              destinationId={destination.id}
              accent={destination.accent}
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
            {CATEGORIES.map((category, index) => (
              <Link
                key={category.id}
                href={`/d/${destination.id}/${category.id}`}
                className="group rounded-2xl border border-line bg-background/55 p-4 transition hover:-translate-y-0.5 hover:border-foreground/25 sm:p-5"
                style={{
                  transform: `rotate(${index % 2 === 0 ? -0.8 : 0.8}deg)`,
                }}
              >
                <p
                  className="text-[11px] uppercase tracking-[0.2em]"
                  style={{ color: destination.accent }}
                >
                  {category.label}
                </p>
                <p className="mt-2 font-display text-lg leading-snug sm:mt-3 sm:text-xl">
                  {category.blurb}
                </p>
                <p className="mt-3 text-sm text-muted transition group-hover:text-foreground sm:mt-4">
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

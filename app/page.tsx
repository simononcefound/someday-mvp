import { DestinationCard } from "@/components/DestinationCard";
import { SiteHeader } from "@/components/SiteHeader";
import { destinations } from "@/data/destinations";

export default function HomePage() {
  return (
    <main className="atmosphere min-h-screen">
      <SiteHeader />
      <section className="relative px-4 pb-12 pt-4 sm:px-8 sm:pb-10 sm:pt-10">
        <div className="mx-auto max-w-6xl">
          <div className="fade-up mb-8 max-w-2xl sm:mb-14">
            <p className="mb-3 text-[11px] uppercase tracking-[0.28em] text-muted sm:mb-4">
              Travel moodboards
            </p>
            <h1 className="font-display text-[clamp(3.25rem,14vw,6.5rem)] leading-[0.88] tracking-tight">
              Someday
            </h1>
            <p className="mt-4 max-w-md text-base leading-relaxed text-muted sm:mt-5 sm:text-lg">
              Pick a destination. Pin the vibe, experiences, food, and stays —
              a tossed pile of prints for the trip you&apos;re craving.
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:grid sm:grid-cols-3 sm:gap-4">
            {destinations.map((destination, index) => (
              <DestinationCard
                key={destination.id}
                destination={destination}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

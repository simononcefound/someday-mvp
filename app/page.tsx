import { DestinationCard } from "@/components/DestinationCard";
import { SiteHeader } from "@/components/SiteHeader";
import { destinations } from "@/data/destinations";

export default function HomePage() {
  return (
    <main className="atmosphere min-h-screen">
      <SiteHeader />
      <section className="relative px-5 pb-10 pt-6 sm:px-8 sm:pt-10">
        <div className="mx-auto max-w-6xl">
          <div className="fade-up mb-10 max-w-2xl sm:mb-14">
            <p className="mb-4 text-[11px] uppercase tracking-[0.28em] text-muted">
              Travel moodboards
            </p>
            <h1 className="font-display text-[clamp(3rem,10vw,6.5rem)] leading-[0.9] tracking-tight">
              Someday
            </h1>
            <p className="mt-5 max-w-md text-base leading-relaxed text-muted sm:text-lg">
              Pick a destination. Pin the vibe, experiences, food, and stays
              that feel right — a board for people with taste.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3 sm:gap-4">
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

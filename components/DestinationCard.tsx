import Image from "next/image";
import Link from "next/link";
import type { Destination } from "@/lib/types";

type DestinationCardProps = {
  destination: Destination;
  index?: number;
};

export function DestinationCard({ destination, index = 0 }: DestinationCardProps) {
  const tilt = index % 3 === 0 ? -2.8 : index % 3 === 1 ? 2.4 : -1.6;

  return (
    <div className={`fade-up fade-up-delay-${Math.min(index + 1, 3)}`}>
      <div style={{ transform: `rotate(${tilt}deg)` }}>
        <Link
          href={`/d/${destination.id}`}
          className="group relative block aspect-[4/5] overflow-hidden rounded-3xl shadow-[0_16px_40px_rgba(28,26,22,0.16)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_22px_48px_rgba(28,26,22,0.22)]"
        >
          <Image
            src={destination.heroImage}
            alt={destination.name}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition duration-700 ease-out group-hover:scale-[1.05]"
            priority={index === 0}
          />
          <div className="hero-scrim absolute inset-0" />
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
            <p
              className="mb-2 text-[11px] uppercase tracking-[0.22em]"
              style={{ color: "color-mix(in srgb, white 70%, transparent)" }}
            >
              Destination
            </p>
            <h2 className="font-display text-3xl text-white sm:text-4xl">
              {destination.name}
            </h2>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/75">
              {destination.tagline}
            </p>
          </div>
        </Link>
      </div>
    </div>
  );
}

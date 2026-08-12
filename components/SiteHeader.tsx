import Link from "next/link";

type SiteHeaderProps = {
  destinationName?: string;
  destinationId?: string;
  pinCount?: number;
  accent?: string;
};

export function SiteHeader({
  destinationName,
  destinationId,
  pinCount,
  accent,
}: SiteHeaderProps) {
  return (
    <header className="relative z-20 flex items-center justify-between gap-4 px-5 py-5 sm:px-8">
      <div className="flex items-baseline gap-3">
        <Link
          href="/"
          className="font-display text-2xl tracking-tight transition-opacity hover:opacity-70"
        >
          Someday
        </Link>
        {destinationName ? (
          <span className="hidden text-sm text-muted sm:inline">
            / {destinationName}
          </span>
        ) : null}
      </div>
      <div className="flex items-center gap-3 text-sm">
        {destinationId ? (
          <Link
            href={`/d/${destinationId}/board`}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-background/70 px-3 py-1.5 backdrop-blur-sm transition hover:border-foreground/30"
            style={accent ? { boxShadow: `inset 0 0 0 1px ${accent}33` } : undefined}
          >
            <span
              className="inline-block h-2 w-2 rounded-full"
              style={{ background: accent ?? "var(--accent)" }}
            />
            Board
            {typeof pinCount === "number" ? (
              <span className="tabular-nums text-muted">{pinCount}</span>
            ) : null}
          </Link>
        ) : null}
      </div>
    </header>
  );
}

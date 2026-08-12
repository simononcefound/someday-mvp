"use client";

import Link from "next/link";
import type { RefObject } from "react";
import { PhotoStack, type StackPhoto } from "@/components/PhotoStack";

type SiteHeaderProps = {
  destinationName?: string;
  destinationId?: string;
  pinCount?: number;
  accent?: string;
  boardTargetRef?: RefObject<HTMLElement | null>;
  catching?: boolean;
  selectingBoard?: boolean;
  onBoardSelect?: () => void;
  peekPhotos?: StackPhoto[];
};

export function SiteHeader({
  destinationName,
  destinationId,
  pinCount,
  accent,
  boardTargetRef,
  catching,
  selectingBoard,
  onBoardSelect,
  peekPhotos = [],
}: SiteHeaderProps) {
  return (
    <header className="relative z-20 flex items-center justify-between gap-3 px-4 py-4 sm:gap-4 sm:px-8 sm:py-5">
      <div className="flex min-w-0 items-baseline gap-2 sm:gap-3">
        <Link
          href="/"
          className="font-display text-xl tracking-tight transition-opacity hover:opacity-70 sm:text-2xl"
        >
          Someday
        </Link>
        {destinationName ? (
          <span className="truncate text-xs text-muted sm:text-sm">
            / {destinationName}
          </span>
        ) : null}
      </div>
      <div className="flex items-center gap-2 text-sm sm:gap-3">
        {destinationId ? (
          <Link
            href={`/d/${destinationId}/board`}
            ref={boardTargetRef as RefObject<HTMLAnchorElement>}
            onClick={() => onBoardSelect?.()}
            className={`board-chip inline-flex items-center gap-2 rounded-full border border-line bg-background/75 py-1 pl-1 pr-3 backdrop-blur-sm transition hover:border-foreground/30 ${catching ? "board-chip-catch" : ""} ${selectingBoard ? "board-chip-select" : ""}`}
            style={
              accent ? { boxShadow: `inset 0 0 0 1px ${accent}33` } : undefined
            }
          >
            <span className="relative flex h-9 w-11 items-center justify-center">
              {peekPhotos.length > 0 ? (
                <PhotoStack
                  photos={peekPhotos}
                  variant="pile"
                  size="sm"
                  max={3}
                  catching={catching}
                  selected={selectingBoard}
                  className="!h-9 !w-11"
                />
              ) : (
                <span
                  className="inline-block h-2.5 w-2.5 rounded-full"
                  style={{ background: accent ?? "var(--accent)" }}
                />
              )}
            </span>
            <span>Board</span>
            {typeof pinCount === "number" ? (
              <span className="tabular-nums text-muted">{pinCount}</span>
            ) : null}
          </Link>
        ) : null}
      </div>
    </header>
  );
}

"use client";

import Image from "next/image";
import { fanPose, pilePose } from "@/lib/pile-layout";

export type StackPhoto = {
  id: string;
  image: string;
  title: string;
};

type PhotoStackProps = {
  photos: StackPhoto[];
  variant?: "pile" | "fan";
  max?: number;
  size?: "sm" | "md" | "lg";
  className?: string;
  selected?: boolean;
  catching?: boolean;
  totalCount?: number;
  emptyLabel?: string;
};

const SIZE = {
  sm: { frame: "h-[4.75rem] w-[5.75rem]", card: "h-14 w-12" },
  md: { frame: "h-36 w-44", card: "h-28 w-24" },
  lg: { frame: "h-52 w-56 sm:h-64 sm:w-72", card: "h-40 w-32 sm:h-48 sm:w-40" },
} as const;

export function PhotoStack({
  photos,
  variant = "pile",
  max = 5,
  size = "md",
  className = "",
  selected = false,
  catching = false,
  totalCount,
  emptyLabel = "Empty pile",
}: PhotoStackProps) {
  const visible = photos.slice(0, max);
  const dims = SIZE[size];
  const overflow =
    typeof totalCount === "number" && totalCount > visible.length
      ? totalCount - visible.length
      : 0;

  return (
    <div
      className={`photo-stack relative ${dims.frame} ${selected ? "stack-selected" : ""} ${catching ? "stack-catching" : ""} ${className}`}
      aria-hidden={visible.length === 0}
    >
      {visible.length === 0 ? (
        <div className="absolute inset-0 flex items-center justify-center rounded-2xl border border-dashed border-line/80 bg-surface/40 px-2 text-center text-[11px] leading-snug text-muted">
          {emptyLabel}
        </div>
      ) : (
        visible.map((photo, index) => {
          const pose =
            variant === "fan"
              ? fanPose(index, visible.length)
              : pilePose(index, { amp: size === "sm" ? 0.55 : 1 });
          return (
            <div
              key={photo.id}
              className="polaroid absolute left-1/2 top-1/2 origin-center will-change-transform"
              style={{
                zIndex: pose.z,
                transform: `translate(-50%, -50%) translate(${pose.x}px, ${pose.y}px) rotate(${pose.rotate}deg) scale(${pose.scale})`,
                ["--stack-i" as string]: String(index),
              }}
            >
              <div
                className={`polaroid-inner relative overflow-hidden rounded-xl bg-white p-[3px] shadow-[0_12px_30px_rgba(28,26,22,0.2)] ring-1 ring-black/5 ${dims.card}`}
              >
                <div className="relative h-full w-full overflow-hidden rounded-[10px]">
                  <Image
                    src={photo.image}
                    alt={photo.title}
                    fill
                    sizes={size === "lg" ? "180px" : "100px"}
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          );
        })
      )}
      {overflow > 0 ? (
        <span className="stack-count absolute -bottom-1 -right-1 z-20 rounded-full bg-foreground px-2 py-0.5 text-[11px] font-medium tabular-nums text-background shadow-md">
          +{overflow}
        </span>
      ) : null}
    </div>
  );
}

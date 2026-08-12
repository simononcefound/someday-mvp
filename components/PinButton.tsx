"use client";

type PinButtonProps = {
  pinned: boolean;
  onToggle: () => void;
  accent: string;
};

export function PinButton({ pinned, onToggle, accent }: PinButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={pinned}
      aria-label={pinned ? "Unpin from moodboard" : "Pin to moodboard"}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        onToggle();
      }}
      className={`inline-flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-md transition ${
        pinned ? "pin-pop text-white" : "border-white/35 bg-black/25 text-white hover:bg-black/40"
      }`}
      style={
        pinned
          ? { background: accent, borderColor: accent }
          : undefined
      }
    >
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4"
        fill={pinned ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.8"
        aria-hidden
      >
        <path d="M12 3.5 14.2 9l5.8.5-4.4 3.8 1.4 5.7L12 16.4 6.9 19l1.4-5.7L4 9.5 9.8 9z" />
      </svg>
    </button>
  );
}

"use client";

import { createContext, useContext } from "react";
import { useMoodboard } from "@/hooks/useMoodboard";
import { SiteHeader } from "@/components/SiteHeader";

type MoodboardApi = ReturnType<typeof useMoodboard>;

const MoodboardContext = createContext<MoodboardApi | null>(null);

export function useMoodboardContext() {
  const value = useContext(MoodboardContext);
  if (!value) {
    throw new Error("useMoodboardContext must be used within DestinationShell");
  }
  return value;
}

type DestinationShellProps = {
  destinationId: string;
  destinationName: string;
  accent: string;
  children: React.ReactNode;
};

export function DestinationShell({
  destinationId,
  destinationName,
  accent,
  children,
}: DestinationShellProps) {
  const board = useMoodboard(destinationId);

  return (
    <MoodboardContext.Provider value={board}>
      <div
        className="atmosphere min-h-screen"
        style={
          {
            "--accent": accent,
          } as React.CSSProperties
        }
      >
        <SiteHeader
          destinationId={destinationId}
          destinationName={destinationName}
          pinCount={board.hydrated ? board.count : undefined}
          accent={accent}
        />
        {children}
      </div>
    </MoodboardContext.Provider>
  );
}

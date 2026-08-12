"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useMoodboard } from "@/hooks/useMoodboard";
import { SiteHeader } from "@/components/SiteHeader";
import type { StackPhoto } from "@/components/PhotoStack";
import { getDestination } from "@/data/destinations";

type MoodboardBase = ReturnType<typeof useMoodboard>;

export type FlyPinPayload = {
  id: string;
  image: string;
  title: string;
  from: DOMRect;
};

type FlyingPin = FlyPinPayload & {
  to: { x: number; y: number };
  key: number;
};

type MoodboardApi = MoodboardBase & {
  boardTargetRef: React.RefObject<HTMLElement | null>;
  pinFromCard: (payload: FlyPinPayload) => void;
  catching: boolean;
  selectingBoard: boolean;
  triggerBoardSelect: () => void;
  lastPinnedId: string | null;
};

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
  const boardTargetRef = useRef<HTMLElement | null>(null);
  const [flying, setFlying] = useState<FlyingPin | null>(null);
  const [catching, setCatching] = useState(false);
  const [selectingBoard, setSelectingBoard] = useState(false);
  const [lastPinnedId, setLastPinnedId] = useState<string | null>(null);
  const flyKey = useRef(0);

  const destination = getDestination(destinationId);

  const peekPhotos: StackPhoto[] = useMemo(() => {
    if (!destination) return [];
    return board.pinnedIds
      .map((id) => destination.items.find((item) => item.id === id))
      .filter((item): item is NonNullable<typeof item> => Boolean(item))
      .slice(-3)
      .map((item) => ({
        id: item.id,
        image: item.image,
        title: item.title,
      }));
  }, [board.pinnedIds, destination]);

  const triggerBoardSelect = useCallback(() => {
    setSelectingBoard(true);
    window.setTimeout(() => setSelectingBoard(false), 700);
  }, []);

  const pinFromCard = useCallback(
    (payload: FlyPinPayload) => {
      const already = board.isPinned(payload.id);
      board.toggle(payload.id);
      if (already) return;

      const target = boardTargetRef.current?.getBoundingClientRect();
      if (!target) {
        setCatching(true);
        setLastPinnedId(payload.id);
        window.setTimeout(() => setCatching(false), 650);
        return;
      }

      flyKey.current += 1;
      setFlying({
        ...payload,
        to: {
          x: target.left + target.width / 2,
          y: target.top + target.height / 2,
        },
        key: flyKey.current,
      });
      setLastPinnedId(payload.id);
    },
    [board],
  );

  useEffect(() => {
    if (!flying) return;
    const done = window.setTimeout(() => {
      setFlying(null);
      setCatching(true);
      window.setTimeout(() => setCatching(false), 650);
    }, 520);
    return () => window.clearTimeout(done);
  }, [flying]);

  const value: MoodboardApi = {
    ...board,
    boardTargetRef,
    pinFromCard,
    catching,
    selectingBoard,
    triggerBoardSelect,
    lastPinnedId,
  };

  return (
    <MoodboardContext.Provider value={value}>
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
          boardTargetRef={boardTargetRef}
          catching={catching}
          selectingBoard={selectingBoard}
          onBoardSelect={triggerBoardSelect}
          peekPhotos={peekPhotos}
        />
        {children}
        {flying ? (
          <div
            key={flying.key}
            className="fly-pin pointer-events-none fixed z-[80]"
            style={
              {
                left: flying.from.left + flying.from.width / 2,
                top: flying.from.top + flying.from.height / 2,
                ["--fly-dx" as string]: `${flying.to.x - (flying.from.left + flying.from.width / 2)}px`,
                ["--fly-dy" as string]: `${flying.to.y - (flying.from.top + flying.from.height / 2)}px`,
              } as React.CSSProperties
            }
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={flying.image}
              alt=""
              className="h-24 w-20 -translate-x-1/2 -translate-y-1/2 rounded-xl object-cover shadow-2xl ring-2 ring-white"
            />
          </div>
        ) : null}
      </div>
    </MoodboardContext.Provider>
  );
}

const PREFIX = "someday:moodboard:";

function key(destinationId: string) {
  return `${PREFIX}${destinationId}`;
}

export function readPinnedIds(destinationId: string): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(key(destinationId));
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((id): id is string => typeof id === "string");
  } catch {
    return [];
  }
}

export function writePinnedIds(destinationId: string, ids: string[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key(destinationId), JSON.stringify(ids));
}

export function clearPinnedIds(destinationId: string) {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(key(destinationId));
}

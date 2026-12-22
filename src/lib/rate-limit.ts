type RateLimiterOptions = {
  /** Requests allowed per key within one window. */
  limit: number;
  windowMs: number;
};

type Window = { start: number; count: number };

/**
 * Fixed-window request counter kept in memory. Enough for a single Node.js
 * process (the current hosting); it resets on restart and is not shared
 * between instances, so it limits bursts but is not a billing guarantee.
 */
export function createRateLimiter({ limit, windowMs }: RateLimiterOptions) {
  const windows = new Map<string, Window>();

  return function allow(key: string, now: number = Date.now()): boolean {
    const current = windows.get(key);
    if (!current || now - current.start >= windowMs) {
      // Drop expired entries before the map can grow without bound.
      if (windows.size >= 5000) {
        for (const [entryKey, entry] of windows) {
          if (now - entry.start >= windowMs) windows.delete(entryKey);
        }
      }
      windows.set(key, { start: now, count: 1 });
      return true;
    }
    current.count += 1;
    return current.count <= limit;
  };
}

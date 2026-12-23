/**
 * A small fixed-window rate limiter kept in server memory.
 *
 * It counts per server instance, so it slows down a script hammering one instance but is not
 * a global limit; the hosting platform's firewall or rate limiting should sit in front of it too.
 */
export interface RateLimiter {
  /** Records one attempt for the key; true while the key is still under its limit. */
  take(key: string, now?: number): boolean;
}

export function createRateLimiter({ limit, windowMs, maxKeys = 5_000 }: { limit: number; windowMs: number; maxKeys?: number }): RateLimiter {
  const windows = new Map<string, { count: number; resetAt: number }>();

  const prune = (now: number) => {
    for (const [key, window] of windows) if (window.resetAt <= now) windows.delete(key);
    // Under a flood of distinct keys, drop the oldest so memory stays bounded.
    while (windows.size >= maxKeys) {
      const oldest = windows.keys().next().value;
      if (oldest === undefined) break;
      windows.delete(oldest);
    }
  };

  return {
    take(key, now = Date.now()) {
      const current = windows.get(key);
      if (!current || current.resetAt <= now) {
        if (windows.size >= maxKeys) prune(now);
        windows.set(key, { count: 1, resetAt: now + windowMs });
        return true;
      }
      current.count += 1;
      return current.count <= limit;
    },
  };
}

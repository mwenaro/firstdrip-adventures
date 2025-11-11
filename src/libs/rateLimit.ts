// Simple in-memory rate limiter. NOT suitable for multi-instance production. Use Redis or similar for production.
const WINDOW_MS = 60 * 60 * 1000; // 1 hour
const MAX_REQUESTS = 10; // per window per IP

type Entry = { timestamps: number[] };

const store = new Map<string, Entry>();

export function isRateLimited(key: string) {
  const now = Date.now();
  const entry = store.get(key) || { timestamps: [] };
  // remove old timestamps
  entry.timestamps = entry.timestamps.filter((t) => t > now - WINDOW_MS);
  if (entry.timestamps.length >= MAX_REQUESTS) {
    // store back and return limited
    store.set(key, entry);
    return true;
  }
  entry.timestamps.push(now);
  store.set(key, entry);
  return false;
}

export function rateLimitInfo(key: string) {
  const now = Date.now();
  const entry = store.get(key) || { timestamps: [] };
  entry.timestamps = entry.timestamps.filter((t) => t > now - WINDOW_MS);
  const remaining = Math.max(0, MAX_REQUESTS - entry.timestamps.length);
  return { remaining, windowMs: WINDOW_MS };
}

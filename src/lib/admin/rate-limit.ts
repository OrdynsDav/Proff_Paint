import "server-only";

type Bucket = { count: number; resetAt: number };

// globalThis, чтобы состояние пережило HMR в dev
const g = globalThis as typeof globalThis & {
  __adminRateLimit?: Map<string, Bucket>;
};
const buckets = (g.__adminRateLimit ??= new Map<string, Bucket>());

export function hit(key: string, limit: number, windowMs: number) {
  const now = Date.now();

  for (const [k, b] of buckets) {
    if (b.resetAt <= now) buckets.delete(k);
  }

  const bucket = buckets.get(key) ?? { count: 0, resetAt: now + windowMs };
  bucket.count += 1;
  buckets.set(key, bucket);

  return {
    allowed: bucket.count <= limit,
    retryAfterMin: Math.max(1, Math.ceil((bucket.resetAt - now) / 60_000)),
  };
}

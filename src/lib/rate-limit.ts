import { Redis } from "@upstash/redis";

let redis: Redis | null = null;

function getRedis() {
  if (!redis && process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) {
    redis = new Redis({
      url: process.env.UPSTASH_REDIS_REST_URL,
      token: process.env.UPSTASH_REDIS_REST_TOKEN,
    });
  }
  return redis;
}

const DAILY_LIMIT = 10;

export async function checkRateLimit(ip: string): Promise<{
  allowed: boolean;
  remaining: number;
}> {
  const r = getRedis();
  if (!r) {
    // If Redis is not configured, allow all requests (dev mode)
    return { allowed: true, remaining: DAILY_LIMIT };
  }

  const key = `ratelimit:${ip}`;
  const current = await r.get<number>(key);

  if (current === null) {
    // First request today
    await r.set(key, 1, { ex: 86400 }); // 24 hours
    return { allowed: true, remaining: DAILY_LIMIT - 1 };
  }

  if (current >= DAILY_LIMIT) {
    return { allowed: false, remaining: 0 };
  }

  await r.incr(key);
  return { allowed: true, remaining: DAILY_LIMIT - current - 1 };
}

import { kv } from '@vercel/kv'

// Fixed window: 10 requests per hour per IP.
// Silently disabled when KV env vars are absent (local dev).
export async function checkRateLimit(ip: string): Promise<boolean> {
  if (!process.env.KV_REST_API_URL || !process.env.KV_REST_API_TOKEN) {
    return true
  }

  const bucket = Math.floor(Date.now() / 3_600_000)  // changes every hour
  const key = `rl:${ip}:${bucket}`

  const count = await kv.incr(key)
  if (count === 1) {
    await kv.expire(key, 3600)
  }
  return count <= 10
}

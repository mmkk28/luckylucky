import { Ratelimit } from '@upstash/ratelimit'
import { Redis } from '@upstash/redis'

let ratelimit: Ratelimit | null = null

function getInstance(): Ratelimit | null {
  if (!process.env.UPSTASH_REDIS_REST_URL || !process.env.UPSTASH_REDIS_REST_TOKEN) {
    return null
  }
  if (!ratelimit) {
    ratelimit = new Ratelimit({
      redis: Redis.fromEnv(),
      limiter: Ratelimit.slidingWindow(10, '1 h'),
      analytics: false,
    })
  }
  return ratelimit
}

export async function checkRateLimit(ip: string): Promise<boolean> {
  const rl = getInstance()
  if (!rl) return true  // no Upstash config → pass through (local dev)
  const { success } = await rl.limit(ip)
  return success
}

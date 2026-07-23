import { Ratelimit } from '@upstash/ratelimit'
import { Redis } from '@upstash/redis'

let ratelimit: Ratelimit | null = null

function getInstance(): Ratelimit | null {
  const url = process.env.KV_REST_API_URL
  const token = process.env.KV_REST_API_TOKEN
  if (!url || !token) return null
  if (!ratelimit) {
    ratelimit = new Ratelimit({
      redis: new Redis({ url, token }),
      limiter: Ratelimit.slidingWindow(10, '1 h'),
      analytics: false,
    })
  }
  return ratelimit
}

export async function checkRateLimit(ip: string): Promise<boolean> {
  const rl = getInstance()
  if (!rl) return true
  const { success } = await rl.limit(ip)
  return success
}

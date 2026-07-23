import crypto from 'crypto'

type TokenPayload = {
  rid: string  // reading session ID
  iat: number  // issued at (unix ms) — fixed at initial reading delivery
  n: number    // follow-ups consumed so far
}

const CAP_COUNT = 2
const CAP_MS = 15 * 60 * 1000

export type CapResult = 'ok' | 'count' | 'time'

function secret() {
  return process.env.FOLLOWUP_TOKEN_SECRET ?? 'dev-secret'
}

function sign(data: string): string {
  return crypto.createHmac('sha256', secret()).update(data).digest('hex')
}

function encode(payload: TokenPayload): string {
  const data = Buffer.from(JSON.stringify(payload)).toString('base64url')
  return `${data}.${sign(data)}`
}

function decode(token: string): TokenPayload | null {
  const dot = token.lastIndexOf('.')
  if (dot === -1) return null
  const data = token.slice(0, dot)
  const sig = token.slice(dot + 1)
  const expected = sign(data)
  const sigBuf = Buffer.from(sig, 'hex')
  const expectedBuf = Buffer.from(expected, 'hex')
  if (sigBuf.length !== expectedBuf.length) return null
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return null
  try {
    return JSON.parse(Buffer.from(data, 'base64url').toString('utf8')) as TokenPayload
  } catch {
    return null
  }
}

export function createReadingToken(): string {
  return encode({ rid: crypto.randomBytes(8).toString('hex'), iat: Date.now(), n: 0 })
}

export function advanceToken(token: string): string | null {
  const payload = decode(token)
  if (!payload) return null
  return encode({ ...payload, n: payload.n + 1 })
}

export function checkCap(token: string): CapResult {
  const payload = decode(token)
  if (!payload) return 'count'
  if (payload.n >= CAP_COUNT) return 'count'
  if (Date.now() - payload.iat > CAP_MS) return 'time'
  return 'ok'
}

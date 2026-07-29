import type { VercelRequest, VercelResponse } from '@vercel/node'
import { aiClient } from '../lib/ai/client.js'
import { buildPrompt, type FollowUp } from '../lib/ai/prompt.js'
import { getPersonaById } from '../lib/personas/index.js'
import { getCategories } from '../lib/categories/index.js'
import { createReadingToken, advanceToken, checkCap } from '../lib/ai/token.js'
import { checkRateLimit } from '../lib/rateLimit.js'

const MAX_ATTEMPTS = 3

async function generateValidated(prompt: string, declineLine?: string): Promise<string> {
  let last = ''
  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
    const candidate = await aiClient.generate(prompt)
    const valid = await aiClient.validate(candidate, declineLine)
    if (valid) return candidate
    last = candidate
    console.warn(`[/api/reading] attempt ${attempt + 1} failed validation`)
  }
  return last
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const ip =
    (req.headers['x-forwarded-for'] as string | undefined)?.split(',')[0].trim() ??
    req.socket.remoteAddress ??
    'unknown'

  if (!(await checkRateLimit(ip))) {
    return res.status(429).json({ error: 'Too many requests — please try again later.' })
  }

  const { question, personaId, categoryId, cardsDrawn, followUpHistory, token } =
    req.body as {
      question?: string
      personaId?: string
      categoryId?: string
      cardsDrawn?: { id: string; name: string; isReversed: boolean }[]
      followUpHistory?: FollowUp[]
      token?: string
    }

  if (!question?.trim()) {
    return res.status(400).json({ error: 'question is required' })
  }

  const persona = personaId ? getPersonaById(personaId) : undefined
  const categories = getCategories()
  const category = categoryId
    ? categories.find((c) => c.id === categoryId)
    : undefined

  const isFollowUp = followUpHistory && followUpHistory.length > 0

  // Follow-up path: verify token and enforce cap
  if (isFollowUp) {
    if (!token) {
      return res.status(400).json({ error: 'token required for follow-ups' })
    }

    const cap = checkCap(token)
    if (cap !== 'ok') {
      const signOffLine = persona?.signOffLine ?? 'Our time together has come to its natural end.'
      return res.status(200).json({ reading: signOffLine, capReached: true })
    }

    const prompt = persona && category && cardsDrawn?.length
      ? buildPrompt({ persona, category, question, cardsDrawn, followUpHistory })
      : question

    try {
      const reading = await generateValidated(prompt, persona?.declineLine)
      const nextToken = advanceToken(token)
      return res.status(200).json({ reading, token: nextToken, capReached: false })
    } catch (err) {
      console.error('[/api/reading follow-up]', err)
      return res.status(500).json({ error: 'Failed to generate reading' })
    }
  }

  // Initial reading path (SSE)
  const prompt =
    persona && category && cardsDrawn?.length
      ? buildPrompt({ persona, category, question, cardsDrawn })
      : question

  const wantsSSE = req.headers['accept']?.includes('text/event-stream')

  if (wantsSSE) {
    res.writeHead(200, {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      'Connection': 'keep-alive',
      'X-Accel-Buffering': 'no',
    })

    try {
      const reading = await generateValidated(prompt, persona?.declineLine)

      // Split by whitespace but keep **bold phrases** as atomic tokens
      const tokens = reading.match(/\*\*[^*]+\*\*|\S+|\s+/g) ?? []
      for (const chunk of tokens) {
        res.write(`data: ${JSON.stringify(chunk)}\n\n`)
      }

      // Send token before DONE so client can store it before closing the stream
      const readingToken = createReadingToken()
      res.write(`data: ${JSON.stringify({ _tok: readingToken })}\n\n`)
      res.write('data: [DONE]\n\n')
    } catch (err) {
      console.error('[/api/reading SSE]', err)
      res.write('data: [ERROR]\n\n')
    }

    res.end()
    return
  }

  // Initial reading JSON fallback (non-SSE)
  try {
    const reading = await generateValidated(prompt, persona?.declineLine)
    const readingToken = createReadingToken()
    return res.status(200).json({ reading, token: readingToken })
  } catch (err) {
    console.error('[/api/reading]', err)
    return res.status(500).json({ error: 'Failed to generate reading' })
  }
}

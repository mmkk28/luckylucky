import type { VercelRequest, VercelResponse } from '@vercel/node'
import { aiClient } from '../lib/ai/client.js'
import { buildPrompt, type FollowUp } from '../lib/ai/prompt.js'
import { getPersonaById } from '../lib/personas/index.js'
import { getCategories } from '../lib/categories/index.js'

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

  const { question, personaId, categoryId, cardsDrawn, followUpHistory } =
    req.body as {
      question?: string
      personaId?: string
      categoryId?: string
      cardsDrawn?: { id: string; name: string; isReversed: boolean }[]
      followUpHistory?: FollowUp[]
    }

  if (!question?.trim()) {
    return res.status(400).json({ error: 'question is required' })
  }

  const persona = personaId ? getPersonaById(personaId) : undefined
  const categories = getCategories()
  const category = categoryId
    ? categories.find((c) => c.id === categoryId)
    : undefined

  const prompt =
    persona && category && cardsDrawn?.length
      ? buildPrompt({ persona, category, question, cardsDrawn, followUpHistory })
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
      // Generate and validate the full text before streaming — guardrail requires complete reading
      const reading = await generateValidated(prompt, persona?.declineLine)

      for (const token of reading.split(/(\s+)/)) {
        res.write(`data: ${JSON.stringify(token)}\n\n`)
      }
      res.write('data: [DONE]\n\n')
    } catch (err) {
      console.error('[/api/reading SSE]', err)
      res.write('data: [ERROR]\n\n')
    }

    res.end()
    return
  }

  try {
    const reading = await generateValidated(prompt, persona?.declineLine)
    return res.status(200).json({ reading })
  } catch (err) {
    console.error('[/api/reading]', err)
    return res.status(500).json({ error: 'Failed to generate reading' })
  }
}

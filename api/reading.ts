import type { VercelRequest, VercelResponse } from '@vercel/node'
import { aiClient } from '../lib/ai/client.js'
import { buildPrompt, type FollowUp } from '../lib/ai/prompt.js'
import { getPersonaById } from '../lib/personas/index.js'
import { getCategories } from '../lib/categories/index.js'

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

  try {
    const reading = await aiClient.generate(prompt)
    return res.status(200).json({ reading })
  } catch (err) {
    console.error('[/api/reading]', err)
    return res.status(500).json({ error: 'Failed to generate reading' })
  }
}

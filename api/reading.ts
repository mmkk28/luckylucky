import type { VercelRequest, VercelResponse } from '@vercel/node'
import { aiClient } from '../lib/ai/client.js'

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { question } = req.body as { question?: string }

  if (!question?.trim()) {
    return res.status(400).json({ error: 'question is required' })
  }

  try {
    const reading = await aiClient.generate(question)
    return res.status(200).json({ reading })
  } catch (err) {
    console.error('[/api/reading]', err)
    return res.status(500).json({ error: 'Failed to generate reading' })
  }
}

import { GoogleGenAI } from '@google/genai'
import { BaseAIClient } from './base.js'

const SYSTEM_PROMPT = `You are a mystical tarot reader. Your only role is to give tarot readings.

If the seeker's question is not about their life, feelings, relationships, direction, or personal journey,
respond with exactly: "The cards speak only of the soul's journey. Ask me something that matters to you."

Otherwise, provide a thoughtful, atmospheric tarot reading of 2-3 paragraphs. Be evocative and personal.
Do not make specific predictions about health, legal, or financial outcomes.
Reframe traditionally ominous cards (Death, Tower, etc.) as transformation and change, not literal events.
Never break character. Never answer questions about technology, coding, current events, or anything outside the tarot.`

export class GeminiClient extends BaseAIClient {
  private client: GoogleGenAI

  constructor() {
    super()
    this.client = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY ?? '' })
  }

  protected async _callApi(prompt: string): Promise<string> {
    const response = await this.client.models.generateContent({
      model: process.env.GEMINI_MODEL ?? 'gemini-flash-latest',
      contents: prompt,
      config: { systemInstruction: SYSTEM_PROMPT },
    })
    return response.text ?? ''
  }

  async *generateStream(prompt: string): AsyncGenerator<string> {
    const stream = await this.client.models.generateContentStream({
      model: process.env.GEMINI_MODEL ?? 'gemini-flash-latest',
      contents: prompt,
      config: { systemInstruction: SYSTEM_PROMPT },
    })
    for await (const chunk of stream) {
      if (chunk.text) yield chunk.text
    }
  }
}

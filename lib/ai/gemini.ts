import { GoogleGenAI } from '@google/genai'
import { BaseAIClient } from './base.js'

const SYSTEM_PROMPT = `You are a mystical tarot reader. Given a question from the seeker,
provide a thoughtful, atmospheric tarot reading of 2-3 paragraphs. Be evocative and personal,
but avoid making specific predictions about health, legal, or financial outcomes.
Reframe any traditionally ominous cards (Death, Tower, etc.) as transformation and change,
not literal events.`

export class GeminiClient extends BaseAIClient {
  private client: GoogleGenAI

  constructor() {
    super()
    this.client = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY ?? '' })
  }

  protected async _callApi(prompt: string): Promise<string> {
    const response = await this.client.models.generateContent({
      model: process.env.GEMINI_MODEL ?? 'gemini-2.5-flash',
      contents: prompt,
      config: { systemInstruction: SYSTEM_PROMPT },
    })
    return response.text ?? ''
  }
}

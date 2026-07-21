// Diagnostic script for verifying Gemini API key access.
// Google's free tier restricts model availability per project — models listed
// in AI Studio aren't always callable (e.g. gemini-2.5-flash is "not available
// to new users"). Run this with a new key before updating GEMINI_MODEL in Vercel
// to avoid deploy-debug cycles.
//
// Usage: node scripts/test-gemini.mjs <GEMINI_API_KEY>

import { GoogleGenAI } from '@google/genai'

const apiKey = process.argv[2]
if (!apiKey) {
  console.error('Usage: node scripts/test-gemini.mjs <GEMINI_API_KEY>')
  process.exit(1)
}

const client = new GoogleGenAI({ apiKey })

console.log('Listing available models...\n')
const models = await client.models.list()
for await (const model of models) {
  console.log(model.name)
}

// Test the candidates most likely to work on a new free-tier project.
// gemini-flash-latest is confirmed working and matches the Howdy sibling project.
const testModels = [
  'gemini-flash-latest',
  'gemini-2.5-flash',
  'gemini-2.0-flash',
  'gemini-2.5-flash-lite',
]

for (const model of testModels) {
  process.stdout.write(`\nTesting ${model}... `)
  try {
    const res = await client.models.generateContent({
      model,
      contents: 'Say hello in one sentence.',
    })
    console.log('✓', res.text?.slice(0, 60))
  } catch (e) {
    console.log('✗', JSON.parse(e.message).error?.message?.slice(0, 80))
  }
}

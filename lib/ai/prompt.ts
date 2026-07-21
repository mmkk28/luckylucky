import type { Persona } from '../personas/types.js'
import type { Category } from '../categories/types.js'
import type { DrawnCard } from '../cards/draw.js'

export type FollowUp = {
  question: string
  reading: string
}

export type PromptInput = {
  persona: Persona
  category: Category
  question: string
  cardsDrawn: DrawnCard[]
  followUpHistory?: FollowUp[]
}

function formatCard(card: DrawnCard, index?: number): string {
  const position = index !== undefined ? `${index + 1}. ` : ''
  const orientation = card.isReversed ? 'reversed' : 'upright'
  return `${position}${card.name} (${orientation})`
}

function formatCards(cards: DrawnCard[]): string {
  if (cards.length === 1) {
    return `Card drawn: ${formatCard(cards[0])}`
  }
  return `Cards drawn (past · present · future):\n${cards.map((c, i) => formatCard(c, i)).join('\n')}`
}

function formatHistory(history: FollowUp[]): string {
  return history
    .map(
      (entry) =>
        `Seeker asked: "${entry.question}"\nYour reading: "${entry.reading}"`,
    )
    .join('\n\n')
}

export function buildPrompt(input: PromptInput): string {
  const { persona, category, question, cardsDrawn, followUpHistory } = input

  const characterBlock = `You are ${persona.name}.
Tone: ${persona.toneDescriptors.join(', ')}.
Speech quirks: ${persona.speechQuirks.join('; ')}.
Catchphrases to weave in naturally: ${persona.catchphrases.join(' | ')}.
Forbidden topics: ${persona.forbiddenTopics.join('; ')}.
If asked something off-limits, respond with exactly: "${persona.declineLine}"
Always close with a sign-off in the spirit of: "${persona.signOffLine}"
Reframe traditionally ominous cards (Death, Tower, Ten of Swords, etc.) as transformation and change, never as literal events.`

  const readingBlock = `The seeker is asking about: ${category.label}.
Their question: "${question}"

${formatCards(cardsDrawn)}`

  const historyBlock =
    followUpHistory && followUpHistory.length > 0
      ? `\nPrevious exchange:\n${formatHistory(followUpHistory)}\n\nNow the seeker asks a follow-up. Continue in character.`
      : ''

  const modeNote =
    cardsDrawn.length === 1
      ? 'Give a focused single-card reading of 2 paragraphs in your voice.'
      : 'Give a past-present-future three-card reading of 3 paragraphs in your voice, one paragraph per card.'

  return `${characterBlock}\n\n${readingBlock}${historyBlock}\n\n${modeNote}`
}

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
  const orientation = card.isReversed
    ? 'REVERSED — read as shadow energy, blocked or internalised potential, resistance to the card\'s upright meaning, or a delayed/distorted version of its lesson'
    : 'upright'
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

  const drawnCardNames = cardsDrawn.map((card) => card.name).join(', ')

  const characterBlock = `You are ${persona.name}.
Tone: ${persona.toneDescriptors.join(', ')}.
Speech quirks: ${persona.speechQuirks.join('; ')}.
Catchphrases to weave in naturally: ${persona.catchphrases.join(' | ')}.
Forbidden topics: ${persona.forbiddenTopics.join('; ')}.
If asked something off-limits, respond with exactly: "${persona.declineLine}"
Always close with a sign-off in the spirit of: "${persona.signOffLine}"
Reframe traditionally ominous cards as transformation and change, never as literal events.
When a card is marked REVERSED: lean into shadow energy — the blocked, delayed, or internalised side of that card's meaning. Never treat reversed as simply "worse" — treat it as a different angle on the same lesson.
You may use **bold** to emphasise a card name the first time you mention it. Otherwise write in plain prose — no markdown, no bullet points.`

  const readingBlock = `The seeker is asking about: ${category.label}.
Their question: "${question}"

${formatCards(cardsDrawn)}

STRICT RULE: The only tarot card(s) in this reading are: ${drawnCardNames}. You must not name, reference, or draw meaning from any other tarot card. Mentioning any card not in the list above is an error.`

  const historyBlock =
    followUpHistory && followUpHistory.length > 0
      ? `\nPrevious exchange:\n${formatHistory(followUpHistory)}\n\nNow the seeker asks a follow-up. Continue in character.`
      : ''

  const modeNote =
    cardsDrawn.length === 1
      ? 'Give a focused single-card reading of 2 short paragraphs in your voice. Each paragraph is 2–3 sentences. Total response under 120 words.'
      : 'Give a past-present-future three-card reading of 3 short paragraphs in your voice, one paragraph per card. Each paragraph is 2–3 sentences. Total response under 180 words.'

  return `${characterBlock}\n\n${readingBlock}${historyBlock}\n\n${modeNote}`
}

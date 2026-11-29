import type { Card } from '../cards/draw.js'
import type { Question } from '../categories/types.js'

// Prewritten content for the sample flow, used while live AI readings are paused.
// Nothing here talks to an AI provider — every reading is assembled locally.

export const SAMPLE_NOTICE = 'Sample reading. Live AI readings are paused.'

export const SAMPLE_PERSONA_ID = 'auntie'

export const sampleQuestions: Question[] = [
  { id: 'focus', text: 'Where should I focus my energy right now?' },
  { id: 'opportunity', text: 'What opportunity am I not seeing?' },
  { id: 'heart', text: 'What does my heart most need to hear?' },
]

type SampleCard = Card & {
  meaning: string
  adviceByQuestion: Record<string, string>
}

const sampleCards: SampleCard[] = [
  {
    id: '17-TheStar',
    name: 'The Star',
    meaning:
      "Aiyoo, look at this — **The Star**. You know what this card means? After the storm, the sky clears and there she is, pouring water back into the earth. Hope, healing, a fresh start. Auntie sees everything, you know, and I can see you've been carrying something heavy.",
    adviceByQuestion: {
      focus:
        "So where to put your energy? Into the slow things that fill you back up, lah. Sleep properly. Go back to the hobby you dropped. The Star doesn't rush — she refills. Stop pouring yourself into everyone else's cup first.",
      opportunity:
        "The opportunity you're missing is the quiet one. That idea you keep calling \"just a dream\"? The Star says it's not silly. Write it down, tell one person, take one small step this week. Don't argue with me, just listen.",
      heart:
        "Your heart needs to hear this: you are allowed to hope again. What hurt you before doesn't get to decide what happens next. Soft is not the same as weak.",
    },
  },
  {
    id: '08-Strength',
    name: 'Strength',
    meaning:
      "Hm. **Strength**. A woman calmly closing the lion's mouth — no shouting, no fighting, just patience. This card is not about muscles. It's about the steady kind of courage, the kind that keeps going when nobody is clapping.",
    adviceByQuestion: {
      focus:
        "Focus on the one thing you keep avoiding because it's hard. Don't wrestle it all at once — be gentle and stubborn, a little every day. That's how you tame a lion, and that's how you finish things.",
      opportunity:
        "You're waiting to feel ready before you speak up. Aiyoo, nobody feels ready! The opportunity is the conversation you keep postponing — ask for the role, the raise, the help. Calmly. You're stronger than you give yourself credit for.",
      heart:
        "Your heart needs to hear that being kind to yourself is also strength. You don't have to be hard to be tough. Tame that voice in your head that scolds you — scolding is Auntie's job, not yours.",
    },
  },
  {
    id: 'Cups01',
    name: 'Ace of Cups',
    meaning:
      "Wah, **Ace of Cups**! A cup so full it's spilling over. New feelings, new connection, a heart opening up. The cards are being generous today — don't waste it.",
    adviceByQuestion: {
      focus:
        'Put your energy into people, not just plans. Call your friend back. Have dinner with family — properly, phone down. Have you even eaten today? Fill the cup with good company and the rest will flow.',
      opportunity:
        "The opportunity is hiding in a relationship you already have. Someone around you wants to help or work with you — you're too busy doing everything alone to notice. When the cup is offered, say yes.",
      heart:
        'Your heart needs to hear: it is safe to feel this much. Let yourself receive love without explaining why you deserve it. Just say thank you and take the cup.',
    },
  },
]

export const sampleDeck: Card[] = sampleCards.map(({ id, name }) => ({ id, name }))

export function getSampleReading(cardId: string, questionId: string, signOffLine: string): string | null {
  const sampleCard = sampleCards.find((card) => card.id === cardId)
  const advice = sampleCard?.adviceByQuestion[questionId]
  if (!sampleCard || !advice) return null
  return [sampleCard.meaning, advice, signOffLine].join('\n\n')
}

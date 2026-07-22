import { useState } from 'react'
import type { DrawnCard } from '../../../lib/cards/draw.js'
import { drawCards } from '../../../lib/cards/draw.js'
import { CARD_BACK_URL } from '../../../lib/cards/deck.js'
import { Stage, DeckWrapper, CardLayer, Hint, PickButton, ShuffleLink } from './QuickDraw.styles'

type Props = {
  deck: { id: string; name: string }[]
  onDraw: (cards: DrawnCard[]) => void
}

export function QuickDraw({ deck, onDraw }: Props) {
  const [shuffleKey, setShuffleKey] = useState(0)

  function handlePick() {
    const [card] = drawCards(deck, 1)
    onDraw([card])
  }

  return (
    <Stage>
      <Hint>Focus on your question. Tap the deck when ready.</Hint>
      <DeckWrapper
        key={shuffleKey}
        onClick={handlePick}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handlePick()}
        role="button"
        tabIndex={0}
        aria-label="Draw a card"
      >
        {[2, 1, 0].map((offset) => (
          <CardLayer key={offset} offset={offset} src={CARD_BACK_URL} alt="" />
        ))}
      </DeckWrapper>
      <PickButton onClick={handlePick}>Pick for me</PickButton>
      <ShuffleLink onClick={() => setShuffleKey((k) => k + 1)}>Shuffle again</ShuffleLink>
    </Stage>
  )
}

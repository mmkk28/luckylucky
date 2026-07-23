import type { DrawnCard } from '../../../lib/cards/draw.js'
import { CARD_BACK_URL } from '../../../lib/cards/deck.js'
import { Stage, DeckWrapper, CardLayer, Hint, PickButton, ShuffleLink } from './QuickDraw.styles'

type Props = {
  preDrawnCards: DrawnCard[]
  onDraw: (cards: DrawnCard[]) => void
  onShuffle: () => void
}

export function QuickDraw({ preDrawnCards, onDraw, onShuffle }: Props) {
  function handlePick() {
    onDraw(preDrawnCards)
  }

  return (
    <Stage>
      <Hint>Focus on your question. Tap the deck when ready.</Hint>
      <DeckWrapper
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
      <ShuffleLink onClick={onShuffle}>Shuffle again</ShuffleLink>
    </Stage>
  )
}

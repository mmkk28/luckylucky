import { useState, useMemo } from 'react'
import type { DrawnCard } from '../../../lib/cards/draw.js'
import { drawCards } from '../../../lib/cards/draw.js'
import { cardImageUrl, CARD_BACK_URL } from '../../../lib/cards/deck.js'
import {
  Stage,
  Hint,
  DeckWrapper,
  CardLayer,
  SlotsRow,
  Slot,
  SlotLabel,
  SlotCardFlip,
  SlotCard,
  SlotEmpty,
  SlotCardName,
  PickButton,
  ShuffleLink,
} from './IntenseDraw.styles'

const POSITIONS = ['Past', 'Present', 'Future'] as const

type Props = {
  deck: { id: string; name: string }[]
  onDraw: (cards: DrawnCard[]) => void
}

export function IntenseDraw({ deck, onDraw }: Props) {
  const [revealed, setRevealed] = useState<DrawnCard[]>([])
  const [shuffleKey, setShuffleKey] = useState(0)

  const predrawn = useMemo(() => drawCards(deck, 3), [deck, shuffleKey])

  function handlePick() {
    const next = revealed.length
    if (next >= 3) return
    const nextRevealed = [...revealed, predrawn[next]]
    setRevealed(nextRevealed)
    if (nextRevealed.length === 3) {
      onDraw(nextRevealed)
    }
  }

  function handleShuffle() {
    setRevealed([])
    setShuffleKey((k) => k + 1)
  }

  const remaining = 3 - revealed.length

  return (
    <Stage>
      <SlotsRow>
        {POSITIONS.map((label, i) => (
          <Slot key={label}>
            <SlotLabel>{label}</SlotLabel>
            {revealed[i] ? (
              <>
                <SlotCardFlip>
                  <SlotCard
                    src={cardImageUrl(revealed[i].id)}
                    alt={revealed[i].name}
                    reversed={revealed[i].isReversed}
                  />
                </SlotCardFlip>
                <SlotCardName>
                  {revealed[i].name}{revealed[i].isReversed ? ' (R)' : ''}
                </SlotCardName>
              </>
            ) : (
              <SlotEmpty />
            )}
          </Slot>
        ))}
      </SlotsRow>

      {remaining > 0 && (
        <>
          <Hint>
            {remaining === 3
              ? 'Tap the deck to draw your first card.'
              : `${remaining} card${remaining > 1 ? 's' : ''} remaining — tap to reveal.`}
          </Hint>
          <DeckWrapper
            key={shuffleKey}
            onClick={handlePick}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handlePick()}
            role="button"
            tabIndex={0}
            aria-label={`Draw card ${revealed.length + 1} of 3`}
          >
            {[2, 1, 0].map((offset) => (
              <CardLayer key={offset} offset={offset} src={CARD_BACK_URL} alt="" />
            ))}
          </DeckWrapper>
          <PickButton onClick={handlePick}>
            {revealed.length === 0 ? 'Pick for me' : `Pick card ${revealed.length + 1}`}
          </PickButton>
          {revealed.length === 0 && (
            <ShuffleLink onClick={handleShuffle}>Shuffle again</ShuffleLink>
          )}
        </>
      )}
    </Stage>
  )
}

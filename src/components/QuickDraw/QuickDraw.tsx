import { useState } from 'react'
import type { DrawnCard } from '../../../lib/cards/draw.js'
import { drawCards } from '../../../lib/cards/draw.js'
import { cardImageUrl, CARD_BACK_URL } from '../../../lib/cards/deck.js'
import { Button } from '../../App.styles'
import {
  Stage,
  DeckWrapper,
  CardLayer,
  RevealWrapper,
  RevealImage,
  CardName,
  Orientation,
  Hint,
  ShuffleButton,
} from './QuickDraw.styles'

type Props = {
  deck: { id: string; name: string }[]
  onDraw: (cards: DrawnCard[]) => void
}

export function QuickDraw({ deck, onDraw }: Props) {
  const [drawn, setDrawn] = useState<DrawnCard | null>(null)

  function handlePick() {
    const [card] = drawCards(deck, 1)
    setDrawn(card)
  }

  function handleShuffle() {
    setDrawn(null)
  }

  return (
    <Stage>
      {!drawn ? (
        <>
          <Hint>Focus on your question. Tap the deck when ready.</Hint>
          <DeckWrapper onClick={handlePick} role="button" aria-label="Draw a card">
            {[2, 1, 0].map((offset) => (
              <CardLayer key={offset} offset={offset} src={CARD_BACK_URL} alt="" />
            ))}
          </DeckWrapper>
          <ShuffleButton onClick={handleShuffle}>Shuffle again</ShuffleButton>
        </>
      ) : (
        <>
          <RevealWrapper>
            <RevealImage
              src={cardImageUrl(drawn.id)}
              alt={drawn.name}
              reversed={drawn.isReversed}
            />
            <CardName>{drawn.name}</CardName>
            <Orientation>{drawn.isReversed ? 'Reversed' : 'Upright'}</Orientation>
          </RevealWrapper>
          <Button onClick={() => onDraw([drawn])}>Get my reading</Button>
          <ShuffleButton onClick={handleShuffle}>Pick a different card</ShuffleButton>
        </>
      )}
    </Stage>
  )
}

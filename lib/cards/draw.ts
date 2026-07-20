export type Card = {
  id: string
  name: string
}

export type DrawnCard = Card & {
  isReversed: boolean
}

function shuffleDeck(cards: Card[]): Card[] {
  const shuffled = [...cards]
  for (let currentIndex = shuffled.length - 1; currentIndex > 0; currentIndex--) {
    const swapIndex = Math.floor(Math.random() * (currentIndex + 1))
    ;[shuffled[currentIndex], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[currentIndex]]
  }
  return shuffled
}

export function drawCards(deck: Card[], count: number): DrawnCard[] {
  return shuffleDeck(deck)
    .slice(0, count)
    .map((card) => ({ ...card, isReversed: Math.random() < 0.5 }))
}

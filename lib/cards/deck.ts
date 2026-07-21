import type { Card } from './draw.js'

const GCS_BASE = 'https://storage.googleapis.com/fortune-teller-assets/cards'

export const CARD_BACK_URL = `${GCS_BASE}/CardBacks.png`

export function cardImageUrl(cardId: string): string {
  return `${GCS_BASE}/${cardId}.png`
}

export type { Card }

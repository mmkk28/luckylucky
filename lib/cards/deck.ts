/// <reference types="vite/client" />
import type { Card } from './draw.js'

const GCS_ROOT = 'https://storage.googleapis.com/fortune-teller-assets'

// VITE_ASSET_BASE_URL lets you point at a staging bucket or local dev server
// without a code change. Falls back to GCS in all non-Vite contexts (e.g. vitest, Node).
const ASSET_BASE = (() => {
  try {
    return (import.meta.env?.VITE_ASSET_BASE_URL as string | undefined)?.replace(/\/$/, '') ?? GCS_ROOT
  } catch {
    return GCS_ROOT
  }
})()

export function cardImageUrl(cardId: string): string {
  return `${ASSET_BASE}/cards/${cardId}.png`
}

export const CARD_BACK_URL = `${ASSET_BASE}/cards/CardBacks.png`

// Rewrites a persona JSON asset URL to use the configured base.
// No-op when VITE_ASSET_BASE_URL is not set.
export function resolveAssetUrl(gcsUrl: string): string {
  if (ASSET_BASE === GCS_ROOT) return gcsUrl
  return gcsUrl.replace(GCS_ROOT, ASSET_BASE)
}

export type { Card }

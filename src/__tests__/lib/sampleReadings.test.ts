import { describe, it, expect } from 'vitest'
import deckData from '../../../docs/tarot-deck.json'
import {
  sampleDeck,
  sampleQuestions,
  getSampleReading,
} from '../../../lib/sample/sampleReadings.js'

const deck = deckData as { id: string; name: string }[]

describe('sample readings', () => {
  it('only uses cards that exist in the real deck', () => {
    for (const card of sampleDeck) {
      expect(deck).toContainEqual({ id: card.id, name: card.name })
    }
  })

  it('has a reading for every card and question that names the card', () => {
    for (const card of sampleDeck) {
      for (const question of sampleQuestions) {
        const reading = getSampleReading(card.id, question.id, 'Sign off.')
        expect(reading).toContain(`**${card.name}**`)
        expect(reading?.endsWith('Sign off.')).toBe(true)
      }
    }
  })

  it('gives each question its own advice for the same card', () => {
    for (const card of sampleDeck) {
      const readings = sampleQuestions.map((question) => getSampleReading(card.id, question.id, ''))
      expect(new Set(readings).size).toBe(sampleQuestions.length)
    }
  })

  it('returns null for cards without sample content', () => {
    expect(getSampleReading('00-TheFool', 'focus', '')).toBeNull()
  })
})

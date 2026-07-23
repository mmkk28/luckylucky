import { describe, it, expect } from 'vitest'
import { buildPrompt } from '../../../lib/ai/prompt'
import type { Persona } from '../../../lib/personas/types'
import type { Category } from '../../../lib/categories/types'
import type { DrawnCard } from '../../../lib/cards/draw'

const persona: Persona = {
  id: 'mystic',
  name: 'Victorian Mystic',
  caption: 'A Victorian seer',
  errorLine: 'The energy was disrupted.',
  labelColor: '#C9A227',
  toneDescriptors: ['formal', 'eerie'],
  speechQuirks: ['archaic phrasing'],
  catchphrases: ['The cards do not lie.'],
  forbiddenTopics: ['no diagnostic health claims'],
  declineLine: 'The cards are silent on that, seeker.',
  signOffLine: 'The veil closes for now, child.',
  themeTokens: {
    palette: ['#4A1E2B', '#C9A227', '#F1E9DA'],
    paletteHighContrast: ['#1A0A10', '#F0C846', '#FFFFFF'],
    font: 'ornate-serif',
    background: 'candlelit-vignette',
    animationPace: 'slow-deliberate',
    ambientAnimations: [],
    avatarUrl: '',
    backgroundUrl: '',
    cardFilter: 'none',
  },
}

const category: Category = {
  id: 'love',
  label: 'Love',
  emoji: '♥',
  questions: [],
}

const singleCard: DrawnCard[] = [{ id: 'fool', name: 'The Fool', isReversed: false }]
const threeCards: DrawnCard[] = [
  { id: 'fool', name: 'The Fool', isReversed: false },
  { id: 'death', name: 'Death', isReversed: true },
  { id: 'star', name: 'The Star', isReversed: false },
]

describe('buildPrompt', () => {
  it('includes the persona name and tone', () => {
    const prompt = buildPrompt({ persona, category, question: 'Will I find love?', cardsDrawn: singleCard })
    expect(prompt).toContain('Victorian Mystic')
    expect(prompt).toContain('formal')
  })

  it('includes the question and category', () => {
    const prompt = buildPrompt({ persona, category, question: 'Will I find love?', cardsDrawn: singleCard })
    expect(prompt).toContain('Will I find love?')
    expect(prompt).toContain('Love')
  })

  it('includes card name and orientation for a single card', () => {
    const prompt = buildPrompt({ persona, category, question: 'Will I find love?', cardsDrawn: singleCard })
    expect(prompt).toContain('The Fool')
    expect(prompt).toContain('upright')
  })

  it('formats three cards as past-present-future', () => {
    const prompt = buildPrompt({ persona, category, question: 'Will I find love?', cardsDrawn: threeCards })
    expect(prompt).toContain('past · present · future')
    expect(prompt).toContain('Death')
    expect(prompt).toContain('reversed')
  })

  it('instructs single-card reading for 1 card', () => {
    const prompt = buildPrompt({ persona, category, question: 'Will I find love?', cardsDrawn: singleCard })
    expect(prompt).toContain('single-card reading')
  })

  it('instructs three-card reading for 3 cards', () => {
    const prompt = buildPrompt({ persona, category, question: 'Will I find love?', cardsDrawn: threeCards })
    expect(prompt).toContain('three-card reading')
  })

  it('includes ominous card reframing instruction', () => {
    const prompt = buildPrompt({ persona, category, question: 'Will I find love?', cardsDrawn: singleCard })
    expect(prompt).toContain('transformation and change')
  })

  it('includes follow-up history when provided', () => {
    const prompt = buildPrompt({
      persona,
      category,
      question: 'Tell me more',
      cardsDrawn: singleCard,
      followUpHistory: [{ question: 'Will I find love?', reading: 'The cards say yes.' }],
    })
    expect(prompt).toContain('Will I find love?')
    expect(prompt).toContain('The cards say yes.')
    expect(prompt).toContain('follow-up')
  })

  it('omits history block when no follow-up history', () => {
    const prompt = buildPrompt({ persona, category, question: 'Will I find love?', cardsDrawn: singleCard })
    expect(prompt).not.toContain('Previous exchange')
  })
})

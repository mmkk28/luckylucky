import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { PersonaPicker } from '../../../../src/components/PersonaPicker/PersonaPicker'
import type { Persona } from '../../../../lib/personas/types.js'

const mockPersonas: Persona[] = [
  {
    id: 'mystic',
    name: 'Victorian Mystic',
    caption: 'A Victorian seer who speaks in veiled truths and candlelit ceremony',
    errorLine: 'The veil has clouded…',
    labelColor: '#4A1E2B',
    toneDescriptors: ['formal', 'eerie'],
    speechQuirks: [],
    catchphrases: [],
    forbiddenTopics: [],
    declineLine: '',
    signOffLine: '',
    themeTokens: {
      palette: ['#4A1E2B', '#C9A227', '#F1E9DA'],
      paletteHighContrast: ['#1A0A10', '#F0C846', '#FFFFFF'],
      font: 'ornate-serif',
      background: 'candlelit-vignette',
      animationPace: 'slow-deliberate',
      ambientAnimations: [],
      avatarUrl: 'https://example.com/mystic-avatar.png',
      backgroundUrl: 'https://example.com/mystic-bg.png',
      cardFilter: 'none',
    },
  },
  {
    id: 'trickster',
    name: 'Trickster',
    caption: 'A sly riddler who twists your question before answering it',
    errorLine: 'Ha! Even I can\'t read the cards when the universe glitches.',
    labelColor: '#0B3D2E',
    toneDescriptors: ['playful', 'chaotic'],
    speechQuirks: [],
    catchphrases: [],
    forbiddenTopics: [],
    declineLine: '',
    signOffLine: '',
    themeTokens: {
      palette: ['#0B3D2E', '#111111', '#7CFFB2'],
      paletteHighContrast: ['#000000', '#00FF7F', '#FFFFFF'],
      font: 'sharp-sans-irregular',
      background: 'shifting-gradient-glitch',
      animationPace: 'fast-unpredictable',
      ambientAnimations: [],
      avatarUrl: 'https://example.com/trickster-avatar.png',
      backgroundUrl: 'https://example.com/trickster-bg.png',
      cardFilter: 'none',
    },
  },
]

describe('PersonaPicker', () => {
  it('renders a card for each persona', () => {
    render(<PersonaPicker personas={mockPersonas} onSelect={vi.fn()} />)
    expect(screen.getByText('Victorian Mystic')).toBeInTheDocument()
    expect(screen.getByText('Trickster')).toBeInTheDocument()
  })

  it('renders avatar images with correct alt text', () => {
    render(<PersonaPicker personas={mockPersonas} onSelect={vi.fn()} />)
    expect(screen.getByAltText('Victorian Mystic')).toBeInTheDocument()
    expect(screen.getByAltText('Trickster')).toBeInTheDocument()
  })

  it('renders captions for known persona ids', () => {
    render(<PersonaPicker personas={mockPersonas} onSelect={vi.fn()} />)
    expect(
      screen.getByText('A Victorian seer who speaks in veiled truths and candlelit ceremony')
    ).toBeInTheDocument()
    expect(
      screen.getByText("A sly riddler who twists your question before answering it")
    ).toBeInTheDocument()
  })

  it('calls onSelect with the persona id when a card is clicked', async () => {
    const onSelect = vi.fn()
    render(<PersonaPicker personas={mockPersonas} onSelect={onSelect} />)
    await userEvent.click(screen.getByText('Victorian Mystic'))
    expect(onSelect).toHaveBeenCalledWith('mystic')
  })

  it('calls onSelect with the correct id for each card', async () => {
    const onSelect = vi.fn()
    render(<PersonaPicker personas={mockPersonas} onSelect={onSelect} />)
    await userEvent.click(screen.getByText('Trickster'))
    expect(onSelect).toHaveBeenCalledWith('trickster')
  })
})

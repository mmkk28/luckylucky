import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { PersonaHeader } from '../../../../src/components/PersonaHeader/PersonaHeader'
import type { Persona } from '../../../../lib/personas/types.js'

const mockPersona: Persona = {
  id: 'mystic',
  name: 'Victorian Mystic',
  caption: 'A Victorian seer',
  errorLine: 'The energy was disrupted.',
  labelColor: '#C9A227',
  toneDescriptors: [],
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
}

describe('PersonaHeader', () => {
  it('renders the persona name', () => {
    render(<PersonaHeader persona={mockPersona} />)
    expect(screen.getByText('Victorian Mystic')).toBeInTheDocument()
  })

  it('renders the "Reading with" label', () => {
    render(<PersonaHeader persona={mockPersona} />)
    expect(screen.getByText('Reading with')).toBeInTheDocument()
  })

  it('renders the avatar with correct alt text', () => {
    render(<PersonaHeader persona={mockPersona} />)
    expect(screen.getByAltText('Victorian Mystic')).toBeInTheDocument()
  })
})

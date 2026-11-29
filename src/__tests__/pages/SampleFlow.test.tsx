import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import App from '../../../src/App'
import { cardImageUrl } from '../../../lib/cards/deck.js'
import {
  SAMPLE_NOTICE,
  sampleDeck,
  sampleQuestions,
  getSampleReading,
} from '../../../lib/sample/sampleReadings.js'

const AUNTIE_SIGN_OFF = 'Okay okay, enough questions for today. Go rest, eat something.'
const READING_TIMEOUT = { timeout: 3000 }

let fetchSpy: ReturnType<typeof vi.spyOn>
let xhrOpenSpy: ReturnType<typeof vi.spyOn>

function renderAt(path: string) {
  window.history.pushState({}, '', path)
  return render(<App />)
}

function getRevealedCard() {
  const cardImage = screen.getByRole('button', { name: /click to flip/i }).querySelector('img')!
  const sampleCard = sampleDeck.find((card) => card.name === cardImage.alt)
  expect(sampleCard).toBeDefined()
  return { cardImage, sampleCard: sampleCard! }
}

function expectReadingMatches(cardId: string, questionId: string) {
  const reading = getSampleReading(cardId, questionId, AUNTIE_SIGN_OFF)!
  const pageText = document.body.textContent ?? ''
  for (const paragraph of reading.split('\n\n')) {
    expect(pageText).toContain(paragraph.replace(/\*\*/g, ''))
  }
}

function expectNoAiRequests() {
  expect(fetchSpy).not.toHaveBeenCalled()
  expect(xhrOpenSpy).not.toHaveBeenCalled()
}

beforeEach(() => {
  fetchSpy = vi.spyOn(globalThis, 'fetch')
  xhrOpenSpy = vi.spyOn(XMLHttpRequest.prototype, 'open')
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('sample reading flow', () => {
  it('makes "Try a sample reading" the main homepage button', () => {
    renderAt('/')
    expect(screen.getByRole('link', { name: 'Try a sample reading' })).toHaveAttribute('href', '/sample')
    expect(screen.queryByRole('link', { name: /start reading/i })).not.toBeInTheDocument()
  })

  it('completes a full sample reading with matching card and content, and no AI requests', async () => {
    const user = userEvent.setup()
    renderAt('/')

    await user.click(screen.getByRole('link', { name: 'Try a sample reading' }))
    expect(screen.getByText(SAMPLE_NOTICE)).toBeInTheDocument()

    // Only the sample persona is offered
    const personaButtons = screen.getAllByRole('button', { name: /—/ })
    expect(personaButtons).toHaveLength(1)
    await user.click(screen.getByRole('button', { name: /^Auntie —/ }))

    expect(screen.getByText(SAMPLE_NOTICE)).toBeInTheDocument()
    for (const question of sampleQuestions) {
      expect(screen.getByRole('button', { name: question.text })).toBeInTheDocument()
    }
    await user.click(screen.getByRole('button', { name: sampleQuestions[1].text }))

    // Before the draw
    expect(screen.getByText(SAMPLE_NOTICE)).toBeInTheDocument()
    const deck = screen.getByRole('button', { name: /draw a card/i })

    // Draw with the keyboard
    deck.focus()
    await user.keyboard('{Enter}')

    expect(screen.getByText(/the cards are speaking/i)).toBeInTheDocument()
    expect(await screen.findByText('Your sample reading', {}, READING_TIMEOUT)).toBeInTheDocument()

    const { cardImage, sampleCard } = getRevealedCard()
    expect(cardImage).toHaveAttribute('src', cardImageUrl(sampleCard.id))
    expect(screen.queryByText(/\(Reversed\)/)).not.toBeInTheDocument()
    expectReadingMatches(sampleCard.id, sampleQuestions[1].id)

    // On the result
    expect(screen.getByText(SAMPLE_NOTICE)).toBeInTheDocument()
    // Follow-ups need live AI, so they are not offered
    expect(screen.queryByPlaceholderText(/ask the cards/i)).not.toBeInTheDocument()

    expectNoAiRequests()
  })

  it('makes no AI requests when the visitor shuffles, draws again and starts over', async () => {
    const user = userEvent.setup()
    renderAt('/sample/auntie/0')

    await user.click(screen.getByText('Shuffle again'))
    await user.click(screen.getByText('Pick for me'))
    await screen.findByText('Your sample reading', {}, READING_TIMEOUT)
    expectReadingMatches(getRevealedCard().sampleCard.id, sampleQuestions[0].id)

    await user.click(screen.getByRole('button', { name: 'Draw again' }))
    expect(screen.getByText(SAMPLE_NOTICE)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /draw a card/i }))
    await screen.findByText('Your sample reading', {}, READING_TIMEOUT)
    expectReadingMatches(getRevealedCard().sampleCard.id, sampleQuestions[0].id)

    await user.click(screen.getByRole('button', { name: 'Start over' }))
    expect(screen.getByText(/your sample reader is auntie/i)).toBeInTheDocument()

    expectNoAiRequests()
  })

  it('keeps high-contrast mode on through the sample flow', async () => {
    const user = userEvent.setup()
    renderAt('/sample')

    const toggle = screen.getByRole('switch')
    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-checked', 'true')

    await user.click(screen.getByRole('button', { name: /^Auntie —/ }))
    expect(window.location.search).toBe('?hc=1')
    await user.click(screen.getByRole('button', { name: sampleQuestions[2].text }))
    expect(window.location.search).toBe('?hc=1')
    expect(screen.getByRole('switch')).toHaveAttribute('aria-checked', 'true')
  })

  it('redirects personas and questions that have no sample content', () => {
    renderAt('/sample/mystic')
    expect(window.location.pathname).toBe('/sample')
    expect(within(document.body).getByText(/your sample reader is auntie/i)).toBeInTheDocument()
  })

  it('redirects an out-of-range sample question back to the question list', () => {
    renderAt('/sample/auntie/9')
    expect(window.location.pathname).toBe('/sample/auntie')
  })

  it.each([
    ['/sample/auntie/9?hc=1', '/sample/auntie'],
    ['/sample/mystic/0?hc=1', '/sample'],
    ['/sample/mystic?hc=1', '/sample'],
  ])('keeps high contrast on when redirecting %s', (path, expectedPath) => {
    renderAt(path)
    expect(window.location.pathname).toBe(expectedPath)
    expect(window.location.search).toBe('?hc=1')
    expect(screen.getByRole('switch')).toHaveAttribute('aria-checked', 'true')
  })
})

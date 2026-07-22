import { useState } from 'react'
import { useParams, Navigate } from 'react-router-dom'
import personasData from '../../docs/persona-schemas-final.json'
import categoriesData from '../../docs/categories.json'
import deckData from '../../docs/tarot-deck.json'
import type { Persona } from '../../lib/personas/types.js'
import type { Category } from '../../lib/categories/types.js'
import type { DrawnCard } from '../../lib/cards/draw.js'
import type { FollowUp } from '../../lib/ai/prompt.js'
import { BreatheBeat } from '../components/BreatheBeat/BreatheBeat'
import { QuickDraw } from '../components/QuickDraw/QuickDraw'
import { IntenseDraw } from '../components/IntenseDraw/IntenseDraw'
import { RevealWrapper, RevealImage, CardName } from '../components/QuickDraw/QuickDraw.styles'
import { cardImageUrl } from '../../lib/cards/deck.js'
import {
  Subtitle,
  Input,
  Button,
  ErrorLine,
  RetryButton,
  ErrorMessage,
  ReadingSection,
  ReadingLabel,
  Response,
  FollowUpSection,
  FollowUpLabel,
} from '../App.styles'

type Status = 'idle' | 'loading' | 'done' | 'error'

const personas = personasData as Persona[]
const categories = categoriesData as Category[]
const deck = deckData as { id: string; name: string }[]

function resolveQuestion(categoryId: string, questionIndex: number) {
  if (categoryId === 'surprise-me') {
    const pool = categories.flatMap((c) => c.questions ?? [])
    return pool[questionIndex] ?? null
  }
  const cat = categories.find((c) => c.id === categoryId)
  return cat?.questions?.[questionIndex] ?? null
}

export function DrawPage() {
  const { personaId, categoryId, questionIndex, mode } = useParams()

  const [breatheDone, setBreatheDone] = useState(false)
  const [drawnCards, setDrawnCards] = useState<DrawnCard[]>([])
  const [drawSession, setDrawSession] = useState(0)
  const [response, setResponse] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [followUpHistory, setFollowUpHistory] = useState<FollowUp[]>([])
  const [followUpInput, setFollowUpInput] = useState('')
  const [followUpStatus, setFollowUpStatus] = useState<Status>('idle')

  const persona = personas.find((p) => p.id === personaId) ?? null
  const idx = Number(questionIndex)
  const question = categoryId ? resolveQuestion(categoryId, idx) : null

  if (!persona || !question || (mode !== 'quick' && mode !== 'intense')) {
    return <Navigate to={`/${personaId}`} replace />
  }

  if (!breatheDone) {
    return <BreatheBeat personaId={personaId!} onComplete={() => setBreatheDone(true)} />
  }

  function getErrorLine() {
    return persona?.errorLine ?? 'The energy was disrupted. Please try again.'
  }

  async function handleDraw(cards: DrawnCard[]) {
    setDrawnCards(cards)
    setStatus('loading')
    setResponse('')

    try {
      const res = await fetch('/api/reading', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: question?.text,
          personaId,
          categoryId,
          cardsDrawn: cards,
        }),
      })
      if (!res.ok) throw new Error(`${res.status}`)
      const data = await res.json()
      setResponse(data.reading)
      setStatus('done')
    } catch {
      setStatus('error')
    }
  }

  async function handleFollowUp(e: React.FormEvent) {
    e.preventDefault()
    if (!followUpInput.trim()) return

    const newHistory: FollowUp[] = [
      ...followUpHistory,
      { question: question?.text ?? '', reading: response },
    ]

    setFollowUpStatus('loading')

    try {
      const res = await fetch('/api/reading', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: followUpInput.trim(),
          personaId,
          categoryId,
          cardsDrawn: drawnCards,
          followUpHistory: newHistory,
        }),
      })
      if (!res.ok) throw new Error(`${res.status}`)
      const data = await res.json()
      setFollowUpHistory(newHistory)
      setResponse(data.reading)
      setFollowUpInput('')
      setFollowUpStatus('done')
    } catch {
      setFollowUpStatus('error')
    }
  }

  function handleDrawAgain() {
    setDrawnCards([])
    setDrawSession((n) => n + 1)
    setResponse('')
    setStatus('idle')
    setFollowUpHistory([])
    setFollowUpInput('')
    setFollowUpStatus('idle')
  }

  return (
    <>
      {mode === 'quick' && !drawnCards.length && (
        <QuickDraw deck={deck} onDraw={handleDraw} />
      )}

      {mode === 'intense' && (
        <IntenseDraw key={drawSession} deck={deck} onDraw={handleDraw} />
      )}

      {drawnCards.length > 0 && (
        <>
          {status === 'done' && (
            <Button onClick={handleDrawAgain}>
              Draw again
            </Button>
          )}

          {drawnCards.length === 1 && (
            <RevealWrapper>
              <RevealImage
                src={cardImageUrl(drawnCards[0].id)}
                alt={drawnCards[0].name}
                reversed={drawnCards[0].isReversed}
              />
              <CardName>
                {drawnCards[0].name}{drawnCards[0].isReversed ? ' (Reversed)' : ''}
              </CardName>
            </RevealWrapper>
          )}

          <div aria-live="polite" aria-atomic="true">
            {status === 'loading' && <Subtitle>The cards are speaking…</Subtitle>}
            {status === 'error' && (
              <>
                <ReadingSection>
                  <ReadingLabel>Your reading</ReadingLabel>
                  <Response>
                    <ErrorLine>{getErrorLine()}</ErrorLine>
                  </Response>
                </ReadingSection>
                <RetryButton onClick={() => handleDraw(drawnCards)}>
                  Try again
                </RetryButton>
              </>
            )}
            {status === 'done' && response && (
              <>
                <ReadingSection>
                  <ReadingLabel>Your reading</ReadingLabel>
                  <Response>
                    {response.split(/\n\n+/).map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </Response>
                </ReadingSection>

                <FollowUpSection as="form" onSubmit={handleFollowUp}>
                  <FollowUpLabel>Want to know more? Ask a follow-up.</FollowUpLabel>
                  <Input
                    type="text"
                    value={followUpInput}
                    onChange={(e) => setFollowUpInput(e.target.value)}
                    placeholder="Ask the cards…"
                    disabled={followUpStatus === 'loading'}
                  />
                  <Button
                    type="submit"
                    disabled={followUpStatus === 'loading' || !followUpInput.trim()}
                  >
                    {followUpStatus === 'loading' ? 'Reading…' : 'Show more'}
                  </Button>
                  {followUpStatus === 'error' && (
                    <ErrorMessage>{getErrorLine()}</ErrorMessage>
                  )}
                </FollowUpSection>
              </>
            )}
          </div>
        </>
      )}
    </>
  )
}

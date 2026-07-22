import { useState } from 'react'
import personasData from '../docs/persona-schemas-final.json'
import categoriesData from '../docs/categories.json'
import deckData from '../docs/tarot-deck.json'
import type { Persona } from '../lib/personas/types.js'
import type { Category, Question } from '../lib/categories/types.js'
import type { DrawnCard } from '../lib/cards/draw.js'
import type { FollowUp } from '../lib/ai/prompt.js'
import { PersonaPicker } from './components/PersonaPicker/PersonaPicker'
import { CategoryPicker } from './components/CategoryPicker/CategoryPicker'
import { QuestionPicker } from './components/QuestionPicker/QuestionPicker'
import { PersonaHeader } from './components/PersonaHeader/PersonaHeader'
import { ModePicker, type ReadingMode } from './components/ModePicker/ModePicker'
import { QuickDraw } from './components/QuickDraw/QuickDraw'
import { IntenseDraw } from './components/IntenseDraw/IntenseDraw'
import { RevealWrapper, RevealImage, CardName } from './components/QuickDraw/QuickDraw.styles'
import { cardImageUrl } from '../lib/cards/deck.js'
import {
  PageBackground,
  TopBar,
  ContrastToggleWrapper,
  ContrastToggleLabel,
  ContrastToggleTrack,
  Wrapper,
  Title,
  Subtitle,
  Input,
  Button,
  BackButton,
  ErrorMessage,
  ErrorLine,
  RetryButton,
  ReadingSection,
  ReadingLabel,
  Response,
  FollowUpSection,
  FollowUpLabel,
} from './App.styles'

type Status = 'idle' | 'loading' | 'done' | 'error'

const personas = personasData as Persona[]
const categories = categoriesData as Category[]
const deck = deckData as { id: string; name: string }[]

function getErrorLine(persona: Persona | null): string {
  return persona?.errorLine ?? 'The energy was disrupted. Please try again.'
}

function getRandomQuestion(): Question {
  const pool = categories.flatMap((c) => c.questions ?? [])
  return pool[Math.floor(Math.random() * pool.length)]
}

function App() {
  const [personaId, setPersonaId] = useState<string | null>(null)
  const [categoryId, setCategoryId] = useState<string | null>(null)
  const [question, setQuestion] = useState<Question | null>(null)
  const [mode, setMode] = useState<ReadingMode | null>(null)
  const [highContrast, setHighContrast] = useState(false)
  const [drawnCards, setDrawnCards] = useState<DrawnCard[]>([])
  const [drawSession, setDrawSession] = useState(0)
  const [response, setResponse] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const [followUpHistory, setFollowUpHistory] = useState<FollowUp[]>([])
  const [followUpInput, setFollowUpInput] = useState('')
  const [followUpStatus, setFollowUpStatus] = useState<Status>('idle')

  const persona = personas.find((p) => p.id === personaId) ?? null
  const category = categories.find((c) => c.id === categoryId) ?? null
  const theme = persona?.themeTokens

  function handleSelectCategory(id: string) {
    const cat = categories.find((c) => c.id === id)
    if (cat?.surpriseMe) {
      setQuestion(getRandomQuestion())
      setCategoryId(id)
    } else {
      setCategoryId(id)
    }
  }

  function handleBack() {
    if (drawnCards.length) {
      setDrawnCards([])
      setDrawSession((n) => n + 1)
      setResponse('')
      setStatus('idle')
      setFollowUpHistory([])
      setFollowUpInput('')
      setFollowUpStatus('idle')
    } else if (mode) {
      setMode(null)
    } else if (question) {
      setQuestion(null)
      if (category?.surpriseMe) setCategoryId(null)
    } else if (categoryId) {
      setCategoryId(null)
    } else {
      setPersonaId(null)
    }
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

  const backLabel = drawnCards.length && status === 'done'
    ? 'Draw again'
    : drawnCards.length
      ? null
      : mode
        ? category?.label ?? 'Categories'
        : question
          ? category?.label ?? 'Categories'
          : categoryId
            ? 'Categories'
            : personaId
              ? 'Choose reader'
              : null

  const activePalette = theme
    ? (highContrast ? theme.paletteHighContrast : theme.palette)
    : null

  const cssVars = activePalette
    ? ({
        '--ll-primary': activePalette[0],
        '--ll-accent': highContrast ? activePalette[0] : activePalette[1],
        '--ll-light': activePalette[2],
        '--ll-label': activePalette[0],
      } as React.CSSProperties)
    : {}

  return (
    <>
      <PageBackground url={theme?.backgroundUrl} />
      <Wrapper style={cssVars}>
        <TopBar>
          {backLabel && (
            <BackButton onClick={handleBack}>← {backLabel}</BackButton>
          )}
          <ContrastToggleWrapper>
            <ContrastToggleLabel>High contrast</ContrastToggleLabel>
            <ContrastToggleTrack
              active={highContrast}
              role="switch"
              aria-checked={highContrast}
              onClick={() => setHighContrast((v) => !v)}
            >
              {highContrast ? 'ON' : 'OFF'}
            </ContrastToggleTrack>
          </ContrastToggleWrapper>
        </TopBar>

        <Title>Lucky Lucky</Title>

        {persona && <PersonaHeader persona={persona} />}

        {!personaId && (
          <>
            <Subtitle>Choose your reader</Subtitle>
            <PersonaPicker personas={personas} onSelect={setPersonaId} />
          </>
        )}

        {personaId && !categoryId && (
          <>
            <Subtitle>What's on your mind?</Subtitle>
            <CategoryPicker categories={categories} onSelect={handleSelectCategory} />
          </>
        )}

        {personaId && categoryId && !question && category && !category.surpriseMe && (
          <>
            <Subtitle>{category.label}</Subtitle>
            <QuestionPicker
              questions={category.questions ?? []}
              onSelect={setQuestion}
            />
          </>
        )}

        {personaId && question && !mode && (
          <>
            <Subtitle>How deep would you like to go?</Subtitle>
            <ModePicker onSelect={setMode} />
          </>
        )}

        {personaId && question && mode === 'quick' && !drawnCards.length && (
          <QuickDraw deck={deck} onDraw={handleDraw} />
        )}

        {personaId && question && mode === 'intense' && (
          <IntenseDraw key={drawSession} deck={deck} onDraw={handleDraw} />
        )}

        {personaId && drawnCards.length > 0 && (
          <>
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
                    <ErrorLine>{getErrorLine(persona)}</ErrorLine>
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
                    <ErrorMessage>{getErrorLine(persona)}</ErrorMessage>
                  )}
                </FollowUpSection>
              </>
            )}
            </div>
          </>
        )}
      </Wrapper>
    </>
  )
}

export default App

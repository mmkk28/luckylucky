import { useState } from 'react'
import personasData from '../docs/persona-schemas-final.json'
import categoriesData from '../docs/categories.json'
import deckData from '../docs/tarot-deck.json'
import type { Persona } from '../lib/personas/types.js'
import type { Category, Question } from '../lib/categories/types.js'
import type { DrawnCard } from '../lib/cards/draw.js'
import { PersonaPicker } from './components/PersonaPicker/PersonaPicker'
import { CategoryPicker } from './components/CategoryPicker/CategoryPicker'
import { QuestionPicker } from './components/QuestionPicker/QuestionPicker'
import { PersonaHeader } from './components/PersonaHeader/PersonaHeader'
import { ModePicker, type ReadingMode } from './components/ModePicker/ModePicker'
import { QuickDraw } from './components/QuickDraw/QuickDraw'
import {
  PageBackground,
  Wrapper,
  Title,
  Subtitle,
  Button,
  BackButton,
  ErrorMessage,
  Response,
} from './App.styles'

type Status = 'idle' | 'loading' | 'done' | 'error'

const personas = personasData as Persona[]
const categories = categoriesData as Category[]
const deck = deckData as { id: string; name: string }[]

function getRandomQuestion(): Question {
  const pool = categories.flatMap((c) => c.questions ?? [])
  return pool[Math.floor(Math.random() * pool.length)]
}

function App() {
  const [personaId, setPersonaId] = useState<string | null>(null)
  const [categoryId, setCategoryId] = useState<string | null>(null)
  const [question, setQuestion] = useState<Question | null>(null)
  const [mode, setMode] = useState<ReadingMode | null>(null)
  const [drawnCards, setDrawnCards] = useState<DrawnCard[]>([])
  const [response, setResponse] = useState('')
  const [status, setStatus] = useState<Status>('idle')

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
      setResponse('')
      setStatus('idle')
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

  const backLabel = drawnCards.length
    ? 'Draw again'
    : mode
      ? 'Choose mode'
      : question
        ? category?.label ?? 'Questions'
        : categoryId
          ? persona?.name ?? 'Back'
          : personaId
            ? 'Choose reader'
            : null

  const cssVars = theme
    ? ({
        '--ll-primary': theme.palette[0],
        '--ll-accent': theme.palette[1],
        '--ll-light': theme.palette[2],
      } as React.CSSProperties)
    : {}

  return (
    <>
      <PageBackground url={theme?.backgroundUrl} />
      <Wrapper style={cssVars}>
        <Title>Lucky Lucky</Title>

        {backLabel && (
          <BackButton onClick={handleBack}>← {backLabel}</BackButton>
        )}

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

        {personaId && drawnCards.length > 0 && (
          <>
            {status === 'loading' && <Subtitle>The cards are speaking…</Subtitle>}

            {status === 'error' && (
              <ErrorMessage>Something went wrong. Try again.</ErrorMessage>
            )}

            {status === 'done' && response && (
              <>
                <Response>
                  {response.split(/\n\n+/).map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </Response>
                <Button style={{ marginTop: '1rem' }} onClick={handleBack}>
                  Draw again
                </Button>
              </>
            )}
          </>
        )}
      </Wrapper>
    </>
  )
}

export default App

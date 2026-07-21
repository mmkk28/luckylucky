import { useState } from 'react'
import personasData from '../docs/persona-schemas-final.json'
import categoriesData from '../docs/categories.json'
import type { Persona } from '../lib/personas/types.js'
import type { Category, Question } from '../lib/categories/types.js'
import { PersonaPicker } from './components/PersonaPicker/PersonaPicker'
import { CategoryPicker } from './components/CategoryPicker/CategoryPicker'
import { QuestionPicker } from './components/QuestionPicker/QuestionPicker'
import { PersonaHeader } from './components/PersonaHeader/PersonaHeader'
import {
  PageBackground,
  Wrapper,
  Title,
  Subtitle,
  Form,
  Label,
  Input,
  Button,
  BackButton,
  ErrorMessage,
  Response,
} from './App.styles'

type Status = 'idle' | 'loading' | 'done' | 'error'

const personas = personasData as Persona[]
const categories = categoriesData as Category[]

function getRandomQuestion(): Question {
  const pool = categories.flatMap((c) => c.questions ?? [])
  return pool[Math.floor(Math.random() * pool.length)]
}

function App() {
  const [personaId, setPersonaId] = useState<string | null>(null)
  const [categoryId, setCategoryId] = useState<string | null>(null)
  const [question, setQuestion] = useState<Question | null>(null)
  const [customQuestion, setCustomQuestion] = useState('')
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
    if (question) {
      setQuestion(null)
      setCustomQuestion('')
      setResponse('')
      setStatus('idle')
      if (category?.surpriseMe) setCategoryId(null)
    } else if (categoryId) {
      setCategoryId(null)
    } else {
      setPersonaId(null)
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const text = question?.text ?? customQuestion.trim()
    if (!text || !personaId) return

    setStatus('loading')
    setResponse('')

    try {
      const res = await fetch('/api/reading', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: text, personaId }),
      })
      if (!res.ok) throw new Error(`${res.status}`)
      const data = await res.json()
      setResponse(data.reading)
      setStatus('done')
    } catch {
      setStatus('error')
    }
  }

  const backLabel = question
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

        {personaId && (question || (categoryId && category?.surpriseMe)) && (
          <>
            <Subtitle>{question?.text}</Subtitle>
            <Form onSubmit={handleSubmit}>
              <Label htmlFor="custom">Add more context (optional)</Label>
              <Input
                id="custom"
                type="text"
                value={customQuestion}
                onChange={(e) => setCustomQuestion(e.target.value)}
                placeholder="Any extra detail for the cards…"
                disabled={status === 'loading'}
              />
              <Button type="submit" disabled={status === 'loading'}>
                {status === 'loading' ? 'Reading…' : 'Get your reading'}
              </Button>
            </Form>

            {status === 'error' && (
              <ErrorMessage>Something went wrong. Try again.</ErrorMessage>
            )}

            {status === 'done' && response && (
              <Response>
                {response.split(/\n\n+/).map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </Response>
            )}
          </>
        )}
      </Wrapper>
    </>
  )
}

export default App

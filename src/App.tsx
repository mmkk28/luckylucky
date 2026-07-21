import { useState } from 'react'
import personasData from '../docs/persona-schemas-final.json'
import type { Persona } from '../lib/personas/types.js'
import { PersonaPicker } from './components/PersonaPicker/PersonaPicker'
import { Wrapper, Title, Subtitle, Form, Label, Input, Button, BackButton, ErrorMessage, Response } from './App.styles'

type Status = 'idle' | 'loading' | 'done' | 'error'

const personas = personasData as Persona[]

function App() {
  const [selectedPersonaId, setSelectedPersonaId] = useState<string | null>(null)
  const [question, setQuestion] = useState('')
  const [response, setResponse] = useState('')
  const [status, setStatus] = useState<Status>('idle')

  const selectedPersona = personas.find((p) => p.id === selectedPersonaId) ?? null

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!question.trim() || !selectedPersonaId) return

    setStatus('loading')
    setResponse('')

    try {
      const res = await fetch('/api/reading', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, personaId: selectedPersonaId }),
      })
      if (!res.ok) throw new Error(`${res.status}`)
      const data = await res.json()
      setResponse(data.reading)
      setStatus('done')
    } catch {
      setStatus('error')
    }
  }

  function handleBack() {
    setSelectedPersonaId(null)
    setQuestion('')
    setResponse('')
    setStatus('idle')
  }

  return (
    <Wrapper>
      <Title>Lucky Lucky</Title>

      {!selectedPersona ? (
        <>
          <Subtitle>Choose your reader</Subtitle>
          <PersonaPicker personas={personas} onSelect={setSelectedPersonaId} />
        </>
      ) : (
        <>
          <BackButton onClick={handleBack}>← {selectedPersona.name}</BackButton>
          <Form onSubmit={handleSubmit}>
            <Label htmlFor="question">What would you like to know?</Label>
            <Input
              id="question"
              type="text"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Ask the cards..."
              disabled={status === 'loading'}
            />
            <Button type="submit" disabled={status === 'loading' || !question.trim()}>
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
  )
}

export default App

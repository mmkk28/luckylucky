import { useState } from 'react'
import styled from '@emotion/styled'

type Status = 'idle' | 'loading' | 'done' | 'error'

const Wrapper = styled.main`
  max-width: 600px;
  margin: 4rem auto;
  padding: 0 1rem;
  font-family: sans-serif;
`

const Title = styled.h1`
  margin-bottom: 2rem;
`

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`

const Label = styled.label`
  font-weight: 600;
`

const Input = styled.input`
  padding: 0.5rem;
  font-size: 1rem;
  border: 1px solid #ccc;
  border-radius: 4px;
`

const Button = styled.button`
  padding: 0.6rem 1.2rem;
  font-size: 1rem;
  cursor: pointer;

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`

const ErrorMessage = styled.p`
  color: red;
  margin-top: 1rem;
`

const Response = styled.section`
  margin-top: 2rem;
  padding: 1rem 1.25rem;
  border-left: 3px solid #555;
  background: #f9f9f9;
  line-height: 1.7;

  p {
    margin: 0 0 1rem;
  }

  p:last-child {
    margin-bottom: 0;
  }
`

function App() {
  const [question, setQuestion] = useState('')
  const [response, setResponse] = useState('')
  const [status, setStatus] = useState<Status>('idle')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!question.trim()) return

    setStatus('loading')
    setResponse('')

    try {
      const res = await fetch('/api/reading', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question }),
      })
      if (!res.ok) throw new Error(`${res.status}`)
      const data = await res.json()
      setResponse(data.reading)
      setStatus('done')
    } catch {
      setStatus('error')
    }
  }

  return (
    <Wrapper>
      <Title>Lucky Lucky</Title>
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
    </Wrapper>
  )
}

export default App

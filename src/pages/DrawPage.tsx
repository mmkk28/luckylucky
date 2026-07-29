import { useState, useEffect, useRef } from 'react'
import { useParams, Navigate } from 'react-router-dom'
import type { Persona } from '../../lib/personas/types.js'
import type { Category } from '../../lib/categories/types.js'
import type { DrawnCard } from '../../lib/cards/draw.js'
import type { FollowUp } from '../../lib/ai/prompt.js'
import { drawCards } from '../../lib/cards/draw.js'
import { cardImageUrl } from '../../lib/cards/deck.js'
import personasData from '../../docs/persona-schemas-final.json'
import categoriesData from '../../docs/categories.json'
import deckData from '../../docs/tarot-deck.json'
import { QuickDraw } from '../components/QuickDraw/QuickDraw'
import { IntenseDraw } from '../components/IntenseDraw/IntenseDraw'
import { HoloCard } from '../components/HoloCard/HoloCard'
import { ReadingLoader } from '../components/ReadingLoader/ReadingLoader'
import { RevealWrapper, CardName } from '../components/QuickDraw/QuickDraw.styles'
import {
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
  ScreenReaderOnly,
  ExchangeHistory,
  HistoryExchange,
  HistoryQuestion,
  HistoryAnswer,
} from '../App.styles'

type ReadingPhase = 'pending' | 'streaming' | 'done' | 'typewriter' | 'error'
type FollowUpStatus = 'idle' | 'loading' | 'done' | 'error'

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

  const persona = personas.find((p) => p.id === personaId) ?? null
  const idx = Number(questionIndex)
  const question = categoryId ? resolveQuestion(categoryId, idx) : null

  const cardCount = mode === 'intense' ? 3 : 1

  const [preDrawnCards, setPreDrawnCards] = useState<DrawnCard[]>(
    () => drawCards(deck, cardCount)
  )
  const preDrawnRef = useRef(preDrawnCards)

  // Increments only when user draws — triggers SSE. Starts at 0 so SSE never fires on mount.
  const [readingTrigger, setReadingTrigger] = useState(0)
  const readingCardsRef = useRef<DrawnCard[]>([])

  // Key for resetting IntenseDraw component between draws
  const [drawKey, setDrawKey] = useState(0)

  const [drawnCards, setDrawnCards] = useState<DrawnCard[]>([])

  const [readingText, setReadingText] = useState('')
  const [readingPhase, setReadingPhase] = useState<ReadingPhase>('pending')
  const [typewriterText, setTypewriterText] = useState('')

  const [sessionToken, setSessionToken] = useState<string | null>(null)
  const [followUpHistory, setFollowUpHistory] = useState<FollowUp[]>([])
  const [followUpInput, setFollowUpInput] = useState('')
  const [followUpInputError, setFollowUpInputError] = useState('')
  const [followUpStatus, setFollowUpStatus] = useState<FollowUpStatus>('idle')
  const [followUpCapReached, setFollowUpCapReached] = useState(false)
  const [displayHistory, setDisplayHistory] = useState<{ question: string; reading: string }[]>([])
  const lastFollowUpQuestionRef = useRef('')

  const abortRef = useRef<AbortController | null>(null)

  useEffect(() => {
    // Only fire after the user has drawn (readingTrigger > 0)
    if (!persona || !question || !readingTrigger) return

    abortRef.current?.abort()
    const controller = new AbortController()
    abortRef.current = controller

    setReadingText('')
    setReadingPhase('pending')
    setSessionToken(null)

    const cards = readingCardsRef.current

    ;(async () => {
      try {
        const res = await fetch('/api/reading', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'text/event-stream',
          },
          body: JSON.stringify({
            question: question.text,
            personaId,
            categoryId,
            cardsDrawn: cards,
          }),
          signal: controller.signal,
        })

        if (!res.ok || !res.body) throw new Error(`${res.status}`)

        const reader = res.body.getReader()
        const decoder = new TextDecoder()
        let buffer = ''

        setReadingPhase('streaming')

        while (true) {
          const { done, value } = await reader.read()
          if (done) break

          buffer += decoder.decode(value, { stream: true })
          const lines = buffer.split('\n')
          buffer = lines.pop() ?? ''

          for (const line of lines) {
            if (!line.startsWith('data: ')) continue
            const raw = line.slice(6)
            if (raw === '[DONE]') {
              setReadingPhase('done')
              return
            }
            if (raw === '[ERROR]') throw new Error('stream error')
            try {
              const parsed = JSON.parse(raw)
              if (parsed && typeof parsed === 'object' && '_tok' in parsed) {
                setSessionToken(parsed._tok as string)
              } else {
                setReadingText((prev) => prev + String(parsed))
              }
            } catch {
              // malformed chunk — skip
            }
          }
        }

        setReadingPhase('done')
      } catch (err) {
        if ((err as Error).name === 'AbortError') return
        try {
          const res = await fetch('/api/reading', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              question: question.text,
              personaId,
              categoryId,
              cardsDrawn: cards,
            }),
            signal: controller.signal,
          })
          if (!res.ok) throw new Error(`${res.status}`)
          const data = await res.json()
          setReadingText(data.reading)
          setSessionToken(data.token ?? null)
          setReadingPhase('typewriter')
        } catch (fallbackErr) {
          if ((fallbackErr as Error).name === 'AbortError') return
          setReadingPhase('error')
        }
      }
    })()

    return () => controller.abort()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [readingTrigger])

  useEffect(() => {
    if (readingPhase !== 'typewriter' || !readingText) return

    setTypewriterText('')
    let i = 0
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      setTypewriterText(readingText)
      setReadingPhase('done')
      return
    }

    const interval = setInterval(() => {
      i++
      setTypewriterText(readingText.slice(0, i))
      if (i >= readingText.length) {
        clearInterval(interval)
        setReadingPhase('done')
      }
    }, 18)

    return () => clearInterval(interval)
  }, [readingPhase, readingText])

  if (!persona || !question || (mode !== 'quick' && mode !== 'intense')) {
    return <Navigate to={`/read/${personaId}`} replace />
  }

  function getErrorLine() {
    return persona?.errorLine ?? 'The energy was disrupted. Please try again.'
  }

  function handleDraw(cards: DrawnCard[]) {
    readingCardsRef.current = cards
    setDrawnCards(cards)
    setReadingTrigger((k) => k + 1)
  }

  function handleShuffle() {
    const newCards = drawCards(deck, cardCount)
    preDrawnRef.current = newCards
    setPreDrawnCards(newCards)
    // No SSE restart — user still needs to draw
  }

  function handleFollowUpChange(e: React.ChangeEvent<HTMLInputElement>) {
    setFollowUpInput(e.target.value)
    setFollowUpInputError('')
  }

  function validateFollowUpInput(value: string): string {
    const trimmed = value.trim()
    if (!trimmed) return 'Please enter a question.'
    if (/<[a-z]/i.test(trimmed) || /javascript:/i.test(trimmed) || /on\w+\s*=/i.test(trimmed)) {
      return 'Plain text only — no HTML or scripts.'
    }
    return ''
  }

  async function handleFollowUp(e: React.FormEvent) {
    e.preventDefault()

    const validationError = validateFollowUpInput(followUpInput)
    if (validationError) {
      setFollowUpInputError(validationError)
      return
    }
    if (!sessionToken) return

    setFollowUpInputError('')
    const submittedQuestion = followUpInput.trim()
    const historyQuestion = lastFollowUpQuestionRef.current === ''
      ? (question?.text ?? '')
      : lastFollowUpQuestionRef.current
    const currentReading = readingText

    const newHistory: FollowUp[] = [
      ...followUpHistory,
      { question: question?.text ?? '', reading: readingText },
    ]

    setFollowUpStatus('loading')

    try {
      const res = await fetch('/api/reading', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: submittedQuestion,
          personaId,
          categoryId,
          cardsDrawn: drawnCards,
          followUpHistory: newHistory,
          token: sessionToken,
        }),
      })
      if (!res.ok) throw new Error(`${res.status}`)
      const data = await res.json()

      if (data.capReached) {
        setDisplayHistory(prev => [...prev, { question: historyQuestion, reading: currentReading }])
        lastFollowUpQuestionRef.current = submittedQuestion
        setReadingText(data.reading)
        setReadingPhase('done')
        setFollowUpCapReached(true)
        setFollowUpInput('')
        setFollowUpStatus('done')
        return
      }

      setDisplayHistory(prev => [...prev, { question: historyQuestion, reading: currentReading }])
      lastFollowUpQuestionRef.current = submittedQuestion
      setFollowUpHistory(newHistory)
      setReadingText(data.reading)
      setSessionToken(data.token ?? null)
      setReadingPhase('done')
      setFollowUpInput('')
      setFollowUpStatus('done')
    } catch {
      setFollowUpStatus('error')
    }
  }

  function handleDrawAgain() {
    abortRef.current?.abort()
    const newCards = drawCards(deck, cardCount)
    preDrawnRef.current = newCards
    readingCardsRef.current = []
    setPreDrawnCards(newCards)
    setDrawnCards([])
    setReadingText('')
    setReadingPhase('pending')
    setTypewriterText('')
    setSessionToken(null)
    setFollowUpHistory([])
    setFollowUpInput('')
    setFollowUpInputError('')
    setFollowUpStatus('idle')
    setFollowUpCapReached(false)
    setDisplayHistory([])
    lastFollowUpQuestionRef.current = ''
    setDrawKey((k) => k + 1)
  }

  const displayText = readingPhase === 'typewriter' ? typewriterText : readingText
  const isReadingVisible = readingPhase !== 'pending' || readingText.length > 0

  function renderParagraph(text: string) {
    const parts = text.split(/\*\*(.*?)\*\*/g)
    return parts.map((part, index) =>
      index % 2 === 1 ? <strong key={index}>{part}</strong> : part
    )
  }

  return (
    <>
      {mode === 'quick' && !drawnCards.length && (
        <QuickDraw
          preDrawnCards={preDrawnCards}
          onDraw={handleDraw}
          onShuffle={handleShuffle}
        />
      )}

      {mode === 'intense' && (
        <IntenseDraw
          key={drawKey}
          preDrawnCards={preDrawnCards}
          onDraw={handleDraw}
          onShuffle={handleShuffle}
        />
      )}

      {drawnCards.length > 0 && (
        <>
          {readingPhase === 'done' && (
            <Button onClick={handleDrawAgain}>Draw again</Button>
          )}

          {drawnCards.length === 1 && (
            <RevealWrapper>
              <HoloCard
                src={cardImageUrl(drawnCards[0].id)}
                alt={drawnCards[0].name}
                reversed={drawnCards[0].isReversed}
                width={120}
                height={210}
              />
              <CardName>
                {drawnCards[0].name}{drawnCards[0].isReversed ? ' (Reversed)' : ''}
              </CardName>
            </RevealWrapper>
          )}

          <div>
            {!isReadingVisible && <ReadingLoader />}

            {readingPhase === 'error' && (
              <div aria-live="polite">
                <ReadingSection>
                  <ReadingLabel>Your reading</ReadingLabel>
                  <Response>
                    <ErrorLine>{getErrorLine()}</ErrorLine>
                  </Response>
                </ReadingSection>
                <RetryButton onClick={handleDrawAgain}>Try again</RetryButton>
              </div>
            )}

            {isReadingVisible && readingPhase !== 'error' && displayText && (
              <>
                {displayHistory.length > 0 && (
                  <ExchangeHistory>
                    {displayHistory.map((entry, index) => (
                      <HistoryExchange key={index}>
                        <HistoryQuestion>"{entry.question}"</HistoryQuestion>
                        <HistoryAnswer>
                          {entry.reading.split(/\n\n+/).map((paragraph, paragraphIndex) => (
                            <p key={paragraphIndex}>{renderParagraph(paragraph)}</p>
                          ))}
                        </HistoryAnswer>
                      </HistoryExchange>
                    ))}
                  </ExchangeHistory>
                )}

                <ReadingSection>
                  <ReadingLabel>Your reading</ReadingLabel>
                  <Response aria-hidden="true">
                    {displayText.split(/\n\n+/).map((para, i) => (
                      <p key={i}>{renderParagraph(para)}</p>
                    ))}
                  </Response>
                </ReadingSection>

                <ScreenReaderOnly aria-live="polite" aria-atomic="true">
                  {readingPhase === 'done' ? displayText : ''}
                </ScreenReaderOnly>

                {readingPhase === 'done' && !followUpCapReached && (
                  <FollowUpSection as="form" onSubmit={handleFollowUp}>
                    <FollowUpLabel>Want to know more? Ask a follow-up.</FollowUpLabel>
                    <Input
                      type="text"
                      value={followUpInput}
                      onChange={handleFollowUpChange}
                      placeholder="Ask the cards…"
                      disabled={followUpStatus === 'loading'}
                    />
                    {followUpInputError && (
                      <ErrorMessage>{followUpInputError}</ErrorMessage>
                    )}
                    <Button
                      type="submit"
                      disabled={followUpStatus === 'loading' || !followUpInput.trim() || !sessionToken}
                    >
                      {followUpStatus === 'loading' ? 'Reading…' : 'Show more'}
                    </Button>
                    {followUpStatus === 'error' && (
                      <ErrorMessage>{getErrorLine()}</ErrorMessage>
                    )}
                  </FollowUpSection>
                )}
              </>
            )}
          </div>
        </>
      )}
    </>
  )
}

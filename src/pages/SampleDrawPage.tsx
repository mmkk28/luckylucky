import { useState, useEffect } from 'react'
import { useParams, Navigate } from 'react-router-dom'
import type { Persona } from '../../lib/personas/types.js'
import type { DrawnCard } from '../../lib/cards/draw.js'
import { drawCards } from '../../lib/cards/draw.js'
import { cardImageUrl } from '../../lib/cards/deck.js'
import {
  SAMPLE_PERSONA_ID,
  sampleDeck,
  sampleQuestions,
  getSampleReading,
} from '../../lib/sample/sampleReadings.js'
import personasData from '../../docs/persona-schemas-final.json'
import { QuickDraw } from '../components/QuickDraw/QuickDraw'
import { HoloCard } from '../components/HoloCard/HoloCard'
import { ReadingLoader } from '../components/ReadingLoader/ReadingLoader'
import { RevealWrapper, CardName, ShuffleLink } from '../components/QuickDraw/QuickDraw.styles'
import {
  Button,
  ReadingSection,
  ReadingLabel,
  Response,
  ScreenReaderOnly,
  SampleActions,
} from '../App.styles'
import { useNavigateHC, useHCPath } from '../hooks/useNavigateHC'

// Brief pause so the local reading still feels like the cards are speaking
const SAMPLE_READING_DELAY_MS = 1200

const personas = personasData as Persona[]

// Sample readings are written for upright cards only
function drawSampleCard(): DrawnCard[] {
  return drawCards(sampleDeck, 1).map((card) => ({ ...card, isReversed: false }))
}

function renderParagraph(text: string) {
  const parts = text.split(/\*\*(.*?)\*\*/g)
  return parts.map((part, index) =>
    index % 2 === 1 ? <strong key={index}>{part}</strong> : part
  )
}

export function SampleDrawPage() {
  const { personaId, questionIndex } = useParams()
  const navigate = useNavigateHC()
  const withHC = useHCPath()

  const persona = personas.find((candidate) => candidate.id === personaId) ?? null
  const question = sampleQuestions[Number(questionIndex)] ?? null

  const [preDrawnCards, setPreDrawnCards] = useState<DrawnCard[]>(drawSampleCard)
  const [drawnCards, setDrawnCards] = useState<DrawnCard[]>([])
  const [isReadingRevealed, setIsReadingRevealed] = useState(false)

  useEffect(() => {
    if (!drawnCards.length) return
    const timer = setTimeout(() => setIsReadingRevealed(true), SAMPLE_READING_DELAY_MS)
    return () => clearTimeout(timer)
  }, [drawnCards])

  if (personaId !== SAMPLE_PERSONA_ID || !persona) return <Navigate to={withHC('/sample')} replace />
  if (!question) return <Navigate to={withHC(`/sample/${personaId}`)} replace />

  const drawnCard = drawnCards[0]
  const readingText = drawnCard
    ? getSampleReading(drawnCard.id, question.id, persona.signOffLine)
    : null

  function handleDraw(cards: DrawnCard[]) {
    setIsReadingRevealed(false)
    setDrawnCards(cards)
  }

  function handleDrawAgain() {
    setPreDrawnCards(drawSampleCard())
    setDrawnCards([])
    setIsReadingRevealed(false)
  }

  if (!drawnCard) {
    return (
      <QuickDraw
        preDrawnCards={preDrawnCards}
        onDraw={handleDraw}
        onShuffle={() => setPreDrawnCards(drawSampleCard())}
      />
    )
  }

  return (
    <>
      <RevealWrapper>
        <HoloCard
          src={cardImageUrl(drawnCard.id)}
          alt={drawnCard.name}
          reversed={drawnCard.isReversed}
          width={120}
          height={210}
        />
        <CardName>{drawnCard.name}</CardName>
      </RevealWrapper>

      {!isReadingRevealed && <ReadingLoader />}

      {isReadingRevealed && readingText && (
        <>
          <ReadingSection>
            <ReadingLabel>Your sample reading</ReadingLabel>
            <Response aria-hidden="true">
              {readingText.split(/\n\n+/).map((paragraph, paragraphIndex) => (
                <p key={paragraphIndex}>{renderParagraph(paragraph)}</p>
              ))}
            </Response>
          </ReadingSection>

          <ScreenReaderOnly aria-live="polite" aria-atomic="true">
            {readingText.replace(/\*\*/g, '')}
          </ScreenReaderOnly>

          <SampleActions>
            <Button onClick={handleDrawAgain}>Draw again</Button>
            <ShuffleLink onClick={() => navigate('/sample')}>Start over</ShuffleLink>
          </SampleActions>
        </>
      )}
    </>
  )
}

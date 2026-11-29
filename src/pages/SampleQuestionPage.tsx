import { useParams, Navigate } from 'react-router-dom'
import { SAMPLE_PERSONA_ID, sampleQuestions } from '../../lib/sample/sampleReadings.js'
import { QuestionPicker } from '../components/QuestionPicker/QuestionPicker'
import { Subtitle } from '../App.styles'
import { useNavigateHC, useHCPath } from '../hooks/useNavigateHC'

export function SampleQuestionPage() {
  const { personaId } = useParams()
  const navigate = useNavigateHC()
  const withHC = useHCPath()

  if (personaId !== SAMPLE_PERSONA_ID) return <Navigate to={withHC('/sample')} replace />

  return (
    <>
      <Subtitle>What's on your mind?</Subtitle>
      <QuestionPicker
        questions={sampleQuestions}
        onSelect={(_, index) => navigate(`/sample/${personaId}/${index}`)}
      />
    </>
  )
}

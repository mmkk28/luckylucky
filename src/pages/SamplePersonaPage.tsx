import type { Persona } from '../../lib/personas/types.js'
import personasData from '../../docs/persona-schemas-final.json'
import { SAMPLE_PERSONA_ID } from '../../lib/sample/sampleReadings.js'
import { PersonaPicker } from '../components/PersonaPicker/PersonaPicker'
import { Subtitle } from '../App.styles'
import { useNavigateHC } from '../hooks/useNavigateHC'

// Only personas with prewritten sample content are offered
const samplePersonas = (personasData as Persona[]).filter(
  (persona) => persona.id === SAMPLE_PERSONA_ID,
)

export function SamplePersonaPage() {
  const navigate = useNavigateHC()

  return (
    <>
      <Subtitle>Your sample reader is Auntie. Tap her card to begin.</Subtitle>
      <PersonaPicker personas={samplePersonas} onSelect={(id) => navigate(`/sample/${id}`)} />
    </>
  )
}

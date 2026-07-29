import type { Persona } from '../../lib/personas/types.js'
import personasData from '../../docs/persona-schemas-final.json'
import { PersonaPicker } from '../components/PersonaPicker/PersonaPicker'
import { Subtitle } from '../App.styles'
import { useNavigateHC } from '../hooks/useNavigateHC'

const personas = personasData as Persona[]

export function PersonaPickerPage() {
  const navigate = useNavigateHC()

  return (
    <>
      <Subtitle>Choose your reader</Subtitle>
      <PersonaPicker personas={personas} onSelect={(id) => navigate(`/read/${id}`)} />
    </>
  )
}

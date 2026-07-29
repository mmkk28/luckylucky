import { useParams, Navigate } from 'react-router-dom'
import type { Persona } from '../../lib/personas/types.js'
import type { Category } from '../../lib/categories/types.js'
import personasData from '../../docs/persona-schemas-final.json'
import categoriesData from '../../docs/categories.json'
import { ModePicker } from '../components/ModePicker/ModePicker'
import { Subtitle } from '../App.styles'
import { useNavigateHC } from '../hooks/useNavigateHC'

const personas = personasData as Persona[]
const categories = categoriesData as Category[]

function resolveQuestion(categoryId: string, questionIndex: number) {
  if (categoryId === 'surprise-me') {
    const pool = categories.flatMap((c) => c.questions ?? [])
    return pool[questionIndex] ?? null
  }
  const cat = categories.find((c) => c.id === categoryId)
  return cat?.questions?.[questionIndex] ?? null
}

export function ModePickerPage() {
  const { personaId, categoryId, questionIndex } = useParams()
  const navigate = useNavigateHC()

  const persona = personas.find((p) => p.id === personaId)
  const idx = Number(questionIndex)
  const question = categoryId ? resolveQuestion(categoryId, idx) : null

  if (!persona) return <Navigate to="/" replace />
  if (!question) return <Navigate to={`/read/${personaId}`} replace />

  return (
    <>
      <Subtitle>How deep would you like to go?</Subtitle>
      <ModePicker onSelect={(mode) => navigate(`/read/${personaId}/${categoryId}/${questionIndex}/${mode}`)} />
    </>
  )
}

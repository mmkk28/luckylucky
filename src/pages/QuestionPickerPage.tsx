import { useParams, Navigate } from 'react-router-dom'
import personasData from '../../docs/persona-schemas-final.json'
import categoriesData from '../../docs/categories.json'
import type { Persona } from '../../lib/personas/types.js'
import type { Category } from '../../lib/categories/types.js'
import { QuestionPicker } from '../components/QuestionPicker/QuestionPicker'
import { Subtitle } from '../App.styles'
import { useNavigateHC } from '../hooks/useNavigateHC'

const personas = personasData as Persona[]
const categories = categoriesData as Category[]

export function QuestionPickerPage() {
  const { personaId, categoryId } = useParams()
  const navigate = useNavigateHC()

  const persona = personas.find((p) => p.id === personaId)
  const category = categories.find((c) => c.id === categoryId)

  if (!persona) return <Navigate to="/" replace />
  if (!category || category.surpriseMe) return <Navigate to={`/read/${personaId}`} replace />

  function handleSelect(questionIndex: number) {
    navigate(`/read/${personaId}/${categoryId}/${questionIndex}`)
  }

  return (
    <>
      <Subtitle>{category.label}</Subtitle>
      <QuestionPicker
        questions={category.questions ?? []}
        onSelect={(_, index) => handleSelect(index)}
      />
    </>
  )
}

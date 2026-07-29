import { useParams, Navigate } from 'react-router-dom'
import type { Persona } from '../../lib/personas/types.js'
import type { Category } from '../../lib/categories/types.js'
import personasData from '../../docs/persona-schemas-final.json'
import categoriesData from '../../docs/categories.json'
import { CategoryPicker } from '../components/CategoryPicker/CategoryPicker'
import { Subtitle } from '../App.styles'
import { useNavigateHC } from '../hooks/useNavigateHC'

const personas = personasData as Persona[]
const categories = categoriesData as Category[]

function getRandomQuestionIndex(): number {
  const pool = categories.flatMap((category) => category.questions ?? [])
  return Math.floor(Math.random() * pool.length)
}

export function CategoryPickerPage() {
  const { personaId } = useParams()
  const navigate = useNavigateHC()

  if (!personas.find((persona) => persona.id === personaId)) {
    return <Navigate to="/" replace />
  }

  function handleSelect(categoryId: string) {
    const selectedCategory = categories.find((category) => category.id === categoryId)
    if (selectedCategory?.surpriseMe) {
      navigate(`/read/${personaId}/surprise-me/${getRandomQuestionIndex()}`)
    } else {
      navigate(`/read/${personaId}/${categoryId}`)
    }
  }

  return (
    <>
      <Subtitle>What's on your mind?</Subtitle>
      <CategoryPicker categories={categories} onSelect={handleSelect} />
    </>
  )
}

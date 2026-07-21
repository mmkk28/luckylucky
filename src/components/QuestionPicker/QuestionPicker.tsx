import type { Question } from '../../../lib/categories/types.js'
import { List, Card } from './QuestionPicker.styles'

type Props = {
  questions: Question[]
  onSelect: (question: Question) => void
}

export function QuestionPicker({ questions, onSelect }: Props) {
  return (
    <List>
      {questions.map((question) => (
        <Card key={question.id} onClick={() => onSelect(question)}>
          {question.text}
        </Card>
      ))}
    </List>
  )
}

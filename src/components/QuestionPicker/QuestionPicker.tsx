import type { Question } from '../../../lib/categories/types.js'
import { List, Card } from './QuestionPicker.styles'

type Props = {
  questions: Question[]
  onSelect: (question: Question, index: number) => void
}

export function QuestionPicker({ questions, onSelect }: Props) {
  return (
    <List>
      {questions.map((question, index) => (
        <Card key={index} onClick={() => onSelect(question, index)}>
          {question.text}
        </Card>
      ))}
    </List>
  )
}

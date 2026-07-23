import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { QuestionPicker } from '../../../../src/components/QuestionPicker/QuestionPicker'
import type { Question } from '../../../../lib/categories/types.js'

const mockQuestions: Question[] = [
  { id: 'q1', text: 'Am I opening myself to love right now?' },
  { id: 'q2', text: "What's holding me back in my relationships?" },
]

describe('QuestionPicker', () => {
  it('renders a card for each question', () => {
    render(<QuestionPicker questions={mockQuestions} onSelect={vi.fn()} />)
    expect(screen.getByText('Am I opening myself to love right now?')).toBeInTheDocument()
    expect(screen.getByText("What's holding me back in my relationships?")).toBeInTheDocument()
  })

  it('calls onSelect with the full question object when clicked', async () => {
    const onSelect = vi.fn()
    render(<QuestionPicker questions={mockQuestions} onSelect={onSelect} />)
    await userEvent.click(screen.getByText('Am I opening myself to love right now?'))
    expect(onSelect).toHaveBeenCalledWith(mockQuestions[0], 0)
  })
})

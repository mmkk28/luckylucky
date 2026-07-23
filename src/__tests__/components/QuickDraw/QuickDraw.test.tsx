import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { QuickDraw } from '../../../../src/components/QuickDraw/QuickDraw'

const mockPreDrawnCards = [
  { id: '00-TheFool', name: 'The Fool', isReversed: false },
]

describe('QuickDraw', () => {
  it('shows the hint and deck before drawing', () => {
    render(<QuickDraw preDrawnCards={mockPreDrawnCards} onDraw={vi.fn()} />)
    expect(screen.getByText(/focus on your question/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /draw a card/i })).toBeInTheDocument()
  })

  it('calls onDraw with the pre-drawn card when deck is tapped', async () => {
    const onDraw = vi.fn()
    render(<QuickDraw preDrawnCards={mockPreDrawnCards} onDraw={onDraw} />)
    await userEvent.click(screen.getByRole('button', { name: /draw a card/i }))
    expect(onDraw).toHaveBeenCalledWith(mockPreDrawnCards)
  })
})

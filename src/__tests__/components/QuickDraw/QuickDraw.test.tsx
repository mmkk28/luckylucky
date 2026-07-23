import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { QuickDraw } from '../../../../src/components/QuickDraw/QuickDraw'

const mockPreDrawnCards = [
  { id: '00-TheFool', name: 'The Fool', isReversed: false },
]

describe('QuickDraw', () => {
  it('shows the hint and deck before drawing', () => {
    render(<QuickDraw preDrawnCards={mockPreDrawnCards} onDraw={vi.fn()} onShuffle={vi.fn()} />)
    expect(screen.getByText(/focus on your question/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /draw a card/i })).toBeInTheDocument()
  })

  it('shows shuffle button', () => {
    render(<QuickDraw preDrawnCards={mockPreDrawnCards} onDraw={vi.fn()} onShuffle={vi.fn()} />)
    expect(screen.getByText('Shuffle again')).toBeInTheDocument()
  })

  it('calls onDraw with the pre-drawn card when deck is tapped', async () => {
    const onDraw = vi.fn()
    render(<QuickDraw preDrawnCards={mockPreDrawnCards} onDraw={onDraw} onShuffle={vi.fn()} />)
    await userEvent.click(screen.getByRole('button', { name: /draw a card/i }))
    expect(onDraw).toHaveBeenCalledWith(mockPreDrawnCards)
  })

  it('calls onShuffle when shuffle button is clicked', async () => {
    const onShuffle = vi.fn()
    render(<QuickDraw preDrawnCards={mockPreDrawnCards} onDraw={vi.fn()} onShuffle={onShuffle} />)
    await userEvent.click(screen.getByText('Shuffle again'))
    expect(onShuffle).toHaveBeenCalledTimes(1)
  })
})

import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { IntenseDraw } from '../../../../src/components/IntenseDraw/IntenseDraw'

const mockPreDrawnCards = Array.from({ length: 3 }, (_, i) => ({
  id: `card-${i}`,
  name: `Card ${i}`,
  isReversed: false,
}))

describe('IntenseDraw', () => {
  it('renders Past, Present, Future slot labels', () => {
    render(<IntenseDraw preDrawnCards={mockPreDrawnCards} onDraw={vi.fn()} />)
    expect(screen.getByText('Past')).toBeInTheDocument()
    expect(screen.getByText('Present')).toBeInTheDocument()
    expect(screen.getByText('Future')).toBeInTheDocument()
  })

  it('shows the deck before any card is drawn', () => {
    render(<IntenseDraw preDrawnCards={mockPreDrawnCards} onDraw={vi.fn()} />)
    expect(screen.getByRole('button', { name: /draw card 1 of 3/i })).toBeInTheDocument()
  })

  it('calls onDraw with 3 cards after all three are picked', async () => {
    const onDraw = vi.fn()
    render(<IntenseDraw preDrawnCards={mockPreDrawnCards} onDraw={onDraw} />)

    await userEvent.click(screen.getByRole('button', { name: /draw card 1 of 3/i }))
    await userEvent.click(screen.getByRole('button', { name: /draw card 2 of 3/i }))
    await userEvent.click(screen.getByRole('button', { name: /draw card 3 of 3/i }))

    expect(onDraw).toHaveBeenCalledTimes(1)
    expect(onDraw).toHaveBeenCalledWith(mockPreDrawnCards)
  })

  it('does not call onDraw until all 3 cards are picked', async () => {
    const onDraw = vi.fn()
    render(<IntenseDraw preDrawnCards={mockPreDrawnCards} onDraw={onDraw} />)

    await userEvent.click(screen.getByRole('button', { name: /draw card 1 of 3/i }))
    expect(onDraw).not.toHaveBeenCalled()

    await userEvent.click(screen.getByRole('button', { name: /draw card 2 of 3/i }))
    expect(onDraw).not.toHaveBeenCalled()
  })
})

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
    render(<IntenseDraw preDrawnCards={mockPreDrawnCards} onDraw={vi.fn()} onShuffle={vi.fn()} />)
    expect(screen.getByText('Past')).toBeInTheDocument()
    expect(screen.getByText('Present')).toBeInTheDocument()
    expect(screen.getByText('Future')).toBeInTheDocument()
  })

  it('shows the deck and shuffle button before any card is drawn', () => {
    render(<IntenseDraw preDrawnCards={mockPreDrawnCards} onDraw={vi.fn()} onShuffle={vi.fn()} />)
    expect(screen.getByRole('button', { name: /draw card 1 of 3/i })).toBeInTheDocument()
    expect(screen.getByText('Shuffle again')).toBeInTheDocument()
  })

  it('hides shuffle button after first card is drawn', async () => {
    render(<IntenseDraw preDrawnCards={mockPreDrawnCards} onDraw={vi.fn()} onShuffle={vi.fn()} />)
    await userEvent.click(screen.getByRole('button', { name: /draw card 1 of 3/i }))
    expect(screen.queryByText('Shuffle again')).not.toBeInTheDocument()
  })

  it('calls onShuffle when shuffle button is clicked', async () => {
    const onShuffle = vi.fn()
    render(<IntenseDraw preDrawnCards={mockPreDrawnCards} onDraw={vi.fn()} onShuffle={onShuffle} />)
    await userEvent.click(screen.getByText('Shuffle again'))
    expect(onShuffle).toHaveBeenCalledTimes(1)
  })

  it('calls onDraw with 3 cards after all three are picked', async () => {
    const onDraw = vi.fn()
    render(<IntenseDraw preDrawnCards={mockPreDrawnCards} onDraw={onDraw} onShuffle={vi.fn()} />)

    await userEvent.click(screen.getByRole('button', { name: /draw card 1 of 3/i }))
    await userEvent.click(screen.getByRole('button', { name: /draw card 2 of 3/i }))
    await userEvent.click(screen.getByRole('button', { name: /draw card 3 of 3/i }))

    expect(onDraw).toHaveBeenCalledTimes(1)
    expect(onDraw).toHaveBeenCalledWith(mockPreDrawnCards)
  })

  it('does not call onDraw until all 3 cards are picked', async () => {
    const onDraw = vi.fn()
    render(<IntenseDraw preDrawnCards={mockPreDrawnCards} onDraw={onDraw} onShuffle={vi.fn()} />)

    await userEvent.click(screen.getByRole('button', { name: /draw card 1 of 3/i }))
    expect(onDraw).not.toHaveBeenCalled()

    await userEvent.click(screen.getByRole('button', { name: /draw card 2 of 3/i }))
    expect(onDraw).not.toHaveBeenCalled()
  })
})

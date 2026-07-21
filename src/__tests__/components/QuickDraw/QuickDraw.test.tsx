import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { QuickDraw } from '../../../../src/components/QuickDraw/QuickDraw'

const mockDeck = [
  { id: '00-TheFool', name: 'The Fool' },
  { id: '01-TheMagician', name: 'The Magician' },
]

describe('QuickDraw', () => {
  it('shows the hint and deck before drawing', () => {
    render(<QuickDraw deck={mockDeck} onDraw={vi.fn()} />)
    expect(screen.getByText(/focus on your question/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /draw a card/i })).toBeInTheDocument()
  })

  it('reveals a card and "Get my reading" button after clicking the deck', async () => {
    render(<QuickDraw deck={mockDeck} onDraw={vi.fn()} />)
    await userEvent.click(screen.getByRole('button', { name: /draw a card/i }))
    expect(screen.getByText('Get my reading')).toBeInTheDocument()
    expect(
      screen.getByText(/^(The Fool|The Magician)( \(Reversed\))?$/)
    ).toBeInTheDocument()
  })

  it('calls onDraw with one card when "Get my reading" is clicked', async () => {
    const onDraw = vi.fn()
    render(<QuickDraw deck={mockDeck} onDraw={onDraw} />)
    await userEvent.click(screen.getByRole('button', { name: /draw a card/i }))
    await userEvent.click(screen.getByText('Get my reading'))
    expect(onDraw).toHaveBeenCalledWith(
      expect.arrayContaining([
        expect.objectContaining({ id: expect.any(String), name: expect.any(String), isReversed: expect.any(Boolean) }),
      ])
    )
    expect(onDraw.mock.calls[0][0]).toHaveLength(1)
  })
})

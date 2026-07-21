import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { CategoryPicker } from '../../../../src/components/CategoryPicker/CategoryPicker'
import type { Category } from '../../../../lib/categories/types.js'

const mockCategories: Category[] = [
  { id: 'love', label: 'Love', emoji: '♥', questions: [{ id: 'love-1', text: 'Am I opening myself to love?' }] },
  { id: 'surprise', label: 'Surprise Me', emoji: '✦', surpriseMe: true },
]

describe('CategoryPicker', () => {
  it('renders a card for each category', () => {
    render(<CategoryPicker categories={mockCategories} onSelect={vi.fn()} />)
    expect(screen.getByText('Love')).toBeInTheDocument()
    expect(screen.getByText('Surprise Me')).toBeInTheDocument()
  })

  it('renders emojis', () => {
    render(<CategoryPicker categories={mockCategories} onSelect={vi.fn()} />)
    expect(screen.getByText('♥')).toBeInTheDocument()
  })

  it('calls onSelect with category id when clicked', async () => {
    const onSelect = vi.fn()
    render(<CategoryPicker categories={mockCategories} onSelect={onSelect} />)
    await userEvent.click(screen.getByText('Love'))
    expect(onSelect).toHaveBeenCalledWith('love')
  })

  it('calls onSelect with surprise id for Surprise Me', async () => {
    const onSelect = vi.fn()
    render(<CategoryPicker categories={mockCategories} onSelect={onSelect} />)
    await userEvent.click(screen.getByText('Surprise Me'))
    expect(onSelect).toHaveBeenCalledWith('surprise')
  })
})

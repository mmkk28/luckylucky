import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { ModePicker } from '../../../../src/components/ModePicker/ModePicker'

describe('ModePicker', () => {
  it('renders Quick and Intense options', () => {
    render(<ModePicker onSelect={vi.fn()} />)
    expect(screen.getByText('Quick')).toBeInTheDocument()
    expect(screen.getByText('Intense')).toBeInTheDocument()
  })

  it('calls onSelect with "quick" when Quick is clicked', async () => {
    const onSelect = vi.fn()
    render(<ModePicker onSelect={onSelect} />)
    await userEvent.click(screen.getByText('Quick'))
    expect(onSelect).toHaveBeenCalledWith('quick')
  })

  it('calls onSelect with "intense" when Intense is clicked', async () => {
    const onSelect = vi.fn()
    render(<ModePicker onSelect={onSelect} />)
    await userEvent.click(screen.getByText('Intense'))
    expect(onSelect).toHaveBeenCalledWith('intense')
  })
})

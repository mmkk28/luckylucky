import styled from '@emotion/styled'

export const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
`

export const Card = styled.button`
  padding: 1rem 1.25rem;
  background: #f5f5f5;
  background: color-mix(in srgb, var(--ll-primary, #111) 4%, white);
  border: 1.5px solid rgba(124, 58, 237, 0.25);
  border: 1.5px solid color-mix(in srgb, var(--ll-accent, #7c3aed) 25%, transparent);
  border-radius: 12px;
  cursor: pointer;
  text-align: left;
  font-size: 0.95rem;
  color: var(--ll-primary, #222);
  line-height: 1.5;
  transition: background 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease, transform 0.15s ease;

  &:hover {
    background: #ede9fc;
    background: color-mix(in srgb, var(--ll-accent, #7c3aed) 12%, white);
    border-color: var(--ll-accent, #7c3aed);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
    transform: translateY(-2px);
  }

  &:active {
    transform: translateY(0);
  }
`

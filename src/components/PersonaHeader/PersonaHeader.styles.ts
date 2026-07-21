import styled from '@emotion/styled'

export const Container = styled.div`
  display: flex;
  align-items: center;
  gap: 0.625rem;
  margin-bottom: 1.25rem;
`

export const Avatar = styled.img`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid var(--ll-accent, #7c3aed);
  filter: brightness(1.15);
`

export const Label = styled.span`
  font-size: 0.85rem;
  color: var(--ll-primary, #2d2d2d);
  opacity: 0.75;
`

export const Name = styled.span`
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--ll-primary, #2d2d2d);
`

export const Text = styled.div`
  display: flex;
  flex-direction: column;
  line-height: 1.3;
`

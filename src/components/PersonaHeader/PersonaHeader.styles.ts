import styled from '@emotion/styled'

export const Container = styled.div`
  display: flex;
  align-items: center;
  gap: 0.625rem;
  margin-bottom: 1.25rem;
`

export const Avatar = styled.img`
  width: 64px;
  height: 64px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid var(--ll-accent, #7c3aed);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.15);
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

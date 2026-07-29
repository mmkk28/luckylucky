import styled from '@emotion/styled'
import { keyframes } from '@emotion/react'

const spin = keyframes`
  from { transform: rotate(0deg); }
  to   { transform: rotate(360deg); }
`

const glow = keyframes`
  0%, 100% { opacity: 0.5; }
  50%       { opacity: 1; }
`

export const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  padding: 2rem 0;
`

export const Crystal = styled.span`
  font-size: 2rem;
  color: var(--ll-label, #7c3aed);
  display: inline-block;
  line-height: 1;

  @media (prefers-reduced-motion: no-preference) {
    animation:
      ${spin} 3s linear infinite,
      ${glow} 2s ease-in-out infinite;
  }
`

export const Message = styled.p`
  font-size: 0.88rem;
  font-style: italic;
  color: var(--ll-primary, #333);
  opacity: 0.6;
  margin: 0;
`

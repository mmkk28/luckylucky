import styled from '@emotion/styled'
import { keyframes, css } from '@emotion/react'

const breatheSmooth = keyframes`
  0%, 100% { transform: scale(1); opacity: 0.55; }
  50%       { transform: scale(1.7); opacity: 1; }
`

const breatheTrickster = keyframes`
  0%   { transform: scale(1) skewX(0deg);    opacity: 0.5; }
  18%  { transform: scale(1.35) skewX(3deg); opacity: 0.75; }
  36%  { transform: scale(1.18) skewX(-2deg);opacity: 0.65; }
  54%  { transform: scale(1.62) skewX(4deg); opacity: 1; }
  72%  { transform: scale(1.42) skewX(-3deg);opacity: 0.88; }
  88%  { transform: scale(1.12) skewX(2deg); opacity: 0.7; }
  100% { transform: scale(1) skewX(0deg);    opacity: 0.5; }
`

export interface OrbConfig {
  duration: number
  easing: string
  trickster?: boolean
}

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2.5rem;
  padding: 3rem 0;
`

export const Orb = styled.div<{ config: OrbConfig }>`
  width: 100px;
  height: 100px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 35%, var(--ll-accent, #7c3aed), var(--ll-primary, #111));
  box-shadow: 0 0 40px rgba(124, 58, 237, 0.35);
  box-shadow: 0 0 40px color-mix(in srgb, var(--ll-accent, #7c3aed) 35%, transparent);

  @media (prefers-reduced-motion: no-preference) {
    ${({ config }) => css`
      animation: ${config.trickster ? breatheTrickster : breatheSmooth}
        ${config.duration}ms
        ${config.easing}
        1 forwards;
    `}
  }
`

export const Prompt = styled.p`
  font-size: 1rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: var(--ll-primary, #555);
  opacity: 0.55;
`

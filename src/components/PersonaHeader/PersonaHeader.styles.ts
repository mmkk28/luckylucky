import styled from '@emotion/styled'
import { keyframes } from '@emotion/react'

const holoSweep = keyframes`
  0%   { background-position: 200% 50%; }
  100% { background-position: -200% 50%; }
`

export const Container = styled.div`
  display: flex;
  align-items: center;
  gap: 0.625rem;
  margin-bottom: 1.25rem;
`

export const AvatarWrapper = styled.div`
  position: relative;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  flex-shrink: 0;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 50%;
    background: linear-gradient(
      115deg,
      transparent 20%,
      rgba(255, 255, 255, 0.08) 35%,
      rgba(210, 235, 255, 0.35) 42%,
      rgba(255, 255, 255, 0.55) 50%,
      rgba(220, 255, 235, 0.35) 58%,
      rgba(255, 255, 255, 0.08) 65%,
      transparent 80%
    );
    background-size: 300% 300%;
    mix-blend-mode: screen;
    opacity: 0;
    transition: opacity 0.3s ease;
    pointer-events: none;
    z-index: 1;
  }

  &:hover::before {
    opacity: 1;

    @media (prefers-reduced-motion: no-preference) {
      animation: ${holoSweep} 2.5s linear infinite;
    }
  }
`

export const Avatar = styled.img`
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid var(--ll-accent, #7c3aed);
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.15);
  filter: brightness(1.15);
  display: block;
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

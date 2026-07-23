import styled from '@emotion/styled'
import { keyframes } from '@emotion/react'

const shuffle = keyframes`
  0%   { transform: translateX(0) rotate(0deg); }
  25%  { transform: translateX(-6px) rotate(-2deg); }
  50%  { transform: translateX(0) rotate(0deg); }
  75%  { transform: translateX(6px) rotate(2deg); }
  100% { transform: translateX(0) rotate(0deg); }
`

export const Stage = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
  padding: 1rem 0;
`

export const DeckWrapper = styled.div`
  position: relative;
  width: 120px;
  height: 210px;
  cursor: pointer;
  border-radius: 8px;
  outline: none;

  &:focus-visible {
    outline: 3px solid var(--ll-primary, #111);
    outline-offset: 4px;
  }

  @media (prefers-reduced-motion: no-preference) {
    animation: ${shuffle} 2.4s ease-in-out infinite;
  }
`

export const CardLayer = styled.img<{ offset: number }>`
  position: absolute;
  width: 120px;
  height: 210px;
  object-fit: cover;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
  top: ${({ offset }) => offset * -4}px;
  left: ${({ offset }) => offset * 3}px;
  filter: var(--ll-card-filter, none);
`

const flipIn = keyframes`
  from { transform: rotateY(90deg); opacity: 0; }
  to   { transform: rotateY(0deg);  opacity: 1; }
`

export const RevealWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  animation: ${flipIn} 0.4s ease-out;
`

export const RevealImage = styled.img<{ reversed: boolean }>`
  width: 120px;
  height: 210px;
  object-fit: cover;
  border-radius: 8px;
  border: 3px solid white;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
  transform: ${({ reversed }) => (reversed ? 'rotate(180deg)' : 'none')};
  filter: var(--ll-card-filter, none);
`

export const CardName = styled.p`
  font-size: 1rem;
  font-weight: 700;
  color: var(--ll-primary, #111);
  text-align: center;
`

export const Hint = styled.p`
  font-size: 0.88rem;
  color: var(--ll-primary, #555);
  opacity: 0.7;
  text-align: center;
`

export const PickButton = styled.button`
  padding: 0.6rem 1.5rem;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  border: none;
  border-radius: 8px;
  background: var(--ll-primary, #111);
  color: #fff;
  transition: opacity 0.15s ease;

  &:hover {
    opacity: 0.85;
  }

  &:focus-visible {
    outline: 3px solid var(--ll-primary, #111);
    outline-offset: 2px;
  }
`

export const ShuffleLink = styled.button`
  background: none;
  border: 2px solid var(--ll-primary, #333);
  border-radius: 8px;
  padding: 0.5rem 1.25rem;
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--ll-primary, #333);
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;

  &:hover {
    background: var(--ll-primary, #333);
    color: var(--ll-light, #fff);
  }
`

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
  height: 200px;
  cursor: pointer;

  @media (prefers-reduced-motion: no-preference) {
    animation: ${shuffle} 2.4s ease-in-out infinite;
  }
`

export const CardLayer = styled.img<{ offset: number }>`
  position: absolute;
  width: 120px;
  height: 200px;
  object-fit: cover;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
  top: ${({ offset }) => offset * -4}px;
  left: ${({ offset }) => offset * 3}px;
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
  height: 200px;
  object-fit: cover;
  border-radius: 8px;
  border: 3px solid white;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
  transform: ${({ reversed }) => (reversed ? 'rotate(180deg)' : 'none')};
`

export const ShuffleButton = styled.button`
  background: none;
  border: none;
  font-size: 0.85rem;
  color: var(--ll-primary, #555);
  opacity: 0.6;
  cursor: pointer;
  text-decoration: underline;

  &:hover {
    opacity: 1;
  }
`

export const CardName = styled.p`
  font-size: 1rem;
  font-weight: 700;
  color: var(--ll-primary, #111);
  text-align: center;
`

export const Orientation = styled.p`
  font-size: 0.8rem;
  color: var(--ll-primary, #555);
  opacity: 0.65;
  text-align: center;
  margin-top: -0.5rem;
`

export const Hint = styled.p`
  font-size: 0.88rem;
  color: var(--ll-primary, #555);
  opacity: 0.7;
  text-align: center;
`

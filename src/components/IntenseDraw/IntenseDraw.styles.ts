import styled from '@emotion/styled'
import { keyframes } from '@emotion/react'

const shuffle = keyframes`
  0%   { transform: translateX(0) rotate(0deg); }
  25%  { transform: translateX(-6px) rotate(-2deg); }
  50%  { transform: translateX(0) rotate(0deg); }
  75%  { transform: translateX(6px) rotate(2deg); }
  100% { transform: translateX(0) rotate(0deg); }
`

const flipIn = keyframes`
  from { transform: rotateY(90deg); opacity: 0; }
  to   { transform: rotateY(0deg);  opacity: 1; }
`

export const Stage = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1.5rem;
  padding: 1rem 0;
`

export const Hint = styled.p`
  font-size: 0.88rem;
  color: var(--ll-primary, #555);
  opacity: 0.7;
  text-align: center;
`

export const DeckWrapper = styled.div`
  position: relative;
  width: 90px;
  height: 168px;
  cursor: pointer;
  border-radius: 6px;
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
  width: 90px;
  height: 168px;
  object-fit: cover;
  border-radius: 6px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
  top: ${({ offset }) => offset * -4}px;
  left: ${({ offset }) => offset * 3}px;
  filter: var(--ll-card-filter, none);
`

export const SlotsRow = styled.div`
  display: flex;
  gap: 0.75rem;
  justify-content: center;
`

export const Slot = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.4rem;
`

export const SlotLabel = styled.span`
  font-size: 0.72rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--ll-primary, #555);
  opacity: 0.6;
`

export const SlotCardFlip = styled.div`
  animation: ${flipIn} 0.4s ease-out;
`

export const SlotCard = styled.img<{ reversed: boolean }>`
  width: 90px;
  height: 168px;
  object-fit: cover;
  border-radius: 6px;
  border: 2px solid white;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
  transform: ${({ reversed }) => (reversed ? 'rotate(180deg)' : 'none')};
  display: block;
  filter: var(--ll-card-filter, none);
`

export const SlotEmpty = styled.div`
  width: 90px;
  height: 168px;
  border-radius: 6px;
  border: 2px dashed var(--ll-primary, #ccc);
  opacity: 0.3;
`

export const SlotCardName = styled.span`
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--ll-primary, #111);
  text-align: center;
  max-width: 90px;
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
    color: #fff;
  }
`

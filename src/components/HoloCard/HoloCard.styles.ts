import styled from '@emotion/styled'
import { css } from '@emotion/react'

export const holoOverlays = css`
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: radial-gradient(
      circle at var(--holo-x, 50%) var(--holo-y, 50%),
      rgba(255, 255, 255, 0.38) 0%,
      rgba(210, 235, 255, 0.25) 20%,
      rgba(220, 255, 235, 0.15) 40%,
      transparent 65%
    );
    mix-blend-mode: screen;
    opacity: 0;
    transition: opacity 0.3s ease;
    pointer-events: none;
    z-index: 1;
  }

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: repeating-linear-gradient(
      0deg,
      transparent 0px,
      transparent 3px,
      rgba(255, 255, 255, 0.03) 3px,
      rgba(255, 255, 255, 0.03) 4px
    );
    opacity: 0;
    transition: opacity 0.3s ease;
    pointer-events: none;
    z-index: 2;
  }
`

export const CardScene = styled.div<{ cardWidth: number; cardHeight: number }>`
  position: relative;
  width: ${({ cardWidth }) => cardWidth}px;
  height: ${({ cardHeight }) => cardHeight}px;
  transform-style: preserve-3d;
  cursor: pointer;

  &:hover > div::before { opacity: 1; }
  &:hover > div::after  { opacity: 1; }
`

export const CardFront = styled.div<{ reversed: boolean; cardWidth: number; cardHeight: number }>`
  position: absolute;
  inset: 0;
  border-radius: 8px;
  border: ${({ cardWidth }) => (cardWidth > 100 ? '3px' : '2px')} solid white;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  overflow: hidden;
  ${holoOverlays}

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transform: ${({ reversed }) => (reversed ? 'rotate(180deg)' : 'none')};
    filter: var(--ll-card-filter, none);
  }
`

export const CardBack = styled.div<{ cardWidth: number }>`
  position: absolute;
  inset: 0;
  border-radius: 8px;
  border: ${({ cardWidth }) => (cardWidth > 100 ? '3px' : '2px')} solid white;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  transform: rotateY(180deg);
  overflow: hidden;
  ${holoOverlays}

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`

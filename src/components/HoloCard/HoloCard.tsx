import { useRef } from 'react'
import styled from '@emotion/styled'
import { keyframes, css } from '@emotion/react'
import { CARD_BACK_URL } from '../../../lib/cards/deck.js'

const holoSweep = keyframes`
  0%   { background-position: 200% 50%; }
  100% { background-position: -200% 50%; }
`

const holoOverlays = css`
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: inherit;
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
    opacity: 0;
    mix-blend-mode: screen;
    transition: opacity 0.3s ease;
    pointer-events: none;
    z-index: 1;

    @media (prefers-reduced-motion: no-preference) {
      animation: ${holoSweep} 3.5s linear infinite;
    }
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

const CardScene = styled.div<{ cardWidth: number; cardHeight: number }>`
  position: relative;
  width: ${({ cardWidth }) => cardWidth}px;
  height: ${({ cardHeight }) => cardHeight}px;
  transform-style: preserve-3d;
  cursor: pointer;

  &:hover > div::before { opacity: 1; }
  &:hover > div::after  { opacity: 1; }
`

const CardFront = styled.div<{ reversed: boolean; cardWidth: number; cardHeight: number }>`
  position: absolute;
  inset: 0;
  border-radius: 8px;
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
  overflow: hidden;
  ${holoOverlays}

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    border: ${({ cardWidth }) => (cardWidth > 100 ? '3px' : '2px')} solid white;
    border-radius: 8px;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
    transform: ${({ reversed }) => (reversed ? 'rotate(180deg)' : 'none')};
    filter: var(--ll-card-filter, none);
  }
`

const CardBack = styled.div<{ cardWidth: number }>`
  position: absolute;
  inset: 0;
  border-radius: 8px;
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
    border: ${({ cardWidth }) => (cardWidth > 100 ? '3px' : '2px')} solid white;
    border-radius: 8px;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
  }
`

interface HoloCardProps {
  src: string
  alt: string
  reversed?: boolean
  width?: number
  height?: number
}

export function HoloCard({ src, alt, reversed = false, width = 120, height = 210 }: HoloCardProps) {
  const sceneRef = useRef<HTMLDivElement>(null)
  const tiltRef = useRef({ rx: 0, ry: 0 })
  const flippedRef = useRef(false)

  function applyTransform(transitionMs: number) {
    const element = sceneRef.current
    if (!element) return
    const { rx, ry } = tiltRef.current
    const flipAngle = flippedRef.current ? 180 : 0
    element.style.transition = `transform ${transitionMs}ms ease, box-shadow 0.2s ease`
    element.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${flipAngle + ry}deg)`
    element.style.boxShadow = (rx !== 0 || ry !== 0)
      ? '0 12px 40px rgba(0, 0, 0, 0.4)'
      : '0 4px 16px rgba(0, 0, 0, 0.25)'
  }

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const element = sceneRef.current
    if (!element) return
    const rect = element.getBoundingClientRect()
    tiltRef.current = {
      rx: ((e.clientY - rect.top - rect.height / 2) / rect.height) * -20,
      ry: ((e.clientX - rect.left - rect.width / 2) / rect.width) * 20,
    }
    applyTransform(80)
  }

  function handleMouseLeave() {
    tiltRef.current = { rx: 0, ry: 0 }
    applyTransform(250)
  }

  function handleClick() {
    flippedRef.current = !flippedRef.current
    applyTransform(500)
  }

  return (
    <CardScene
      ref={sceneRef}
      cardWidth={width}
      cardHeight={height}
      onClick={handleClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      role="button"
      aria-label={`${alt} — click to flip`}
      tabIndex={0}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleClick()}
    >
      <CardFront reversed={reversed} cardWidth={width} cardHeight={height}>
        <img src={src} alt={alt} />
      </CardFront>
      <CardBack cardWidth={width}>
        <img src={CARD_BACK_URL} alt="Card back" />
      </CardBack>
    </CardScene>
  )
}

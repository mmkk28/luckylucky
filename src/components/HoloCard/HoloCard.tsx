import { useRef } from 'react'
import styled from '@emotion/styled'
import { keyframes } from '@emotion/react'

const holoSweep = keyframes`
  0%   { background-position: 200% 50%; }
  100% { background-position: -200% 50%; }
`

const HoloWrapper = styled.div<{ cardWidth: number; cardHeight: number }>`
  position: relative;
  width: ${({ cardWidth }) => cardWidth}px;
  height: ${({ cardHeight }) => cardHeight}px;
  border-radius: 8px;
  transform-style: preserve-3d;
  transform: perspective(800px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
  transition: transform 0.12s ease, box-shadow 0.2s ease;

  &:hover {
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.35);
  }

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

  &:hover::before { opacity: 1; }
  &:hover::after  { opacity: 1; }
`

const CardImage = styled.img<{ reversed: boolean; cardWidth: number; cardHeight: number }>`
  display: block;
  width: ${({ cardWidth }) => cardWidth}px;
  height: ${({ cardHeight }) => cardHeight}px;
  object-fit: cover;
  border-radius: 8px;
  border: ${({ cardWidth }) => (cardWidth > 100 ? '3px' : '2px')} solid white;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
  transform: ${({ reversed }) => (reversed ? 'rotate(180deg)' : 'none')};
  filter: var(--ll-card-filter, none);
`

interface HoloCardProps {
  src: string
  alt: string
  reversed?: boolean
  width?: number
  height?: number
}

export function HoloCard({ src, alt, reversed = false, width = 120, height = 210 }: HoloCardProps) {
  const wrapperRef = useRef<HTMLDivElement>(null)

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const element = wrapperRef.current
    if (!element) return
    const rect = element.getBoundingClientRect()
    const rotateX = ((e.clientY - rect.top - rect.height / 2) / rect.height) * -20
    const rotateY = ((e.clientX - rect.left - rect.width / 2) / rect.width) * 20
    element.style.setProperty('--rx', `${rotateX}deg`)
    element.style.setProperty('--ry', `${rotateY}deg`)
  }

  function handleMouseLeave() {
    const element = wrapperRef.current
    if (!element) return
    element.style.setProperty('--rx', '0deg')
    element.style.setProperty('--ry', '0deg')
  }

  return (
    <HoloWrapper
      ref={wrapperRef}
      cardWidth={width}
      cardHeight={height}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <CardImage
        src={src}
        alt={alt}
        reversed={reversed}
        cardWidth={width}
        cardHeight={height}
      />
    </HoloWrapper>
  )
}

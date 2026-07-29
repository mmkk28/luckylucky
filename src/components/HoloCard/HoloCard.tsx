import { useRef } from 'react'
import { CARD_BACK_URL } from '../../../lib/cards/deck.js'
import { CardScene, CardFront, CardBack } from './HoloCard.styles'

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
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    element.style.setProperty('--holo-x', `${x}%`)
    element.style.setProperty('--holo-y', `${y}%`)
    tiltRef.current = {
      rx: ((e.clientY - rect.top - rect.height / 2) / rect.height) * -20,
      ry: ((e.clientX - rect.left - rect.width / 2) / rect.width) * 20,
    }
    applyTransform(80)
  }

  function handleMouseLeave() {
    const element = sceneRef.current
    if (element) {
      element.style.removeProperty('--holo-x')
      element.style.removeProperty('--holo-y')
    }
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

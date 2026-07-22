import { useEffect } from 'react'
import { Container, Orb, Prompt } from './BreatheBeat.styles'
import type { OrbConfig } from './BreatheBeat.styles'

const CONFIGS: Record<string, OrbConfig> = {
  mystic:    { duration: 11000, easing: 'ease-in-out' },
  auntie:    { duration: 9000,  easing: 'ease' },
  trickster: { duration: 9000,  easing: 'ease-in-out', trickster: true },
  detective: { duration: 8000,  easing: 'steps(6, end)' },
}

interface Props {
  personaId: string
  onComplete: () => void
}

export function BreatheBeat({ personaId, onComplete }: Props) {
  const config = CONFIGS[personaId] ?? CONFIGS.mystic
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const delay = prefersReduced ? 1500 : config.duration

  useEffect(() => {
    const t = setTimeout(onComplete, delay)
    return () => clearTimeout(t)
  }, [onComplete, delay])

  return (
    <Container>
      <Orb config={config} />
      <Prompt>Breathe...</Prompt>
    </Container>
  )
}

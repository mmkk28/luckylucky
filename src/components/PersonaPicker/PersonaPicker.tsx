import type { Persona } from '../../../lib/personas/types.js'
import { Grid, Card, Avatar, Caption, Name } from './PersonaPicker.styles'

const CAPTIONS: Record<string, string> = {
  mystic: 'A Victorian seer who speaks in veiled truths and candlelit ceremony',
  trickster: 'A sly riddler who twists your question before answering it',
  auntie: "She'll scold you first, love you after — and she's usually right",
  detective: 'A sharp mind who reads the cards like clues at a crime scene',
}

type Props = {
  personas: Persona[]
  onSelect: (personaId: string) => void
}

export function PersonaPicker({ personas, onSelect }: Props) {
  return (
    <Grid>
      {personas.map((persona) => (
        <Card key={persona.id} onClick={() => onSelect(persona.id)}>
          <Avatar
            src={persona.themeTokens.avatarUrl}
            alt={persona.name}
          />
          <Name>{persona.name}</Name>
          <Caption>{CAPTIONS[persona.id]}</Caption>
        </Card>
      ))}
    </Grid>
  )
}

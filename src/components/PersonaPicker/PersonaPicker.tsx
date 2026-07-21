import type { Persona } from '../../../lib/personas/types.js'
import { Grid, Card, Avatar, Caption, Name } from './PersonaPicker.styles'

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
          <Caption>{persona.caption}</Caption>
        </Card>
      ))}
    </Grid>
  )
}

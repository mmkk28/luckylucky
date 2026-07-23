import type { Persona } from '../../../lib/personas/types.js'
import { resolveAssetUrl } from '../../../lib/cards/deck.js'
import { Grid, Card, Avatar, Caption, Name } from './PersonaPicker.styles'

type Props = {
  personas: Persona[]
  onSelect: (personaId: string) => void
}

export function PersonaPicker({ personas, onSelect }: Props) {
  return (
    <Grid>
      {personas.map((persona) => (
        <Card
          key={persona.id}
          onClick={() => onSelect(persona.id)}
          accentColor={persona.themeTokens.palette[1]}
          primaryColor={persona.themeTokens.palette[0]}
          aria-label={`${persona.name} — ${persona.caption}`}
        >
          <Avatar src={resolveAssetUrl(persona.themeTokens.avatarUrl)} alt={persona.name} />
          <Name primaryColor={persona.themeTokens.palette[0]}>{persona.name}</Name>
          <Caption>{persona.caption}</Caption>
        </Card>
      ))}
    </Grid>
  )
}

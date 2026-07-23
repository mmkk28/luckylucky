import type { Persona } from '../../../lib/personas/types.js'
import { resolveAssetUrl } from '../../../lib/cards/deck.js'
import { Container, Avatar, Label, Name, Text } from './PersonaHeader.styles'

type Props = {
  persona: Persona
}

export function PersonaHeader({ persona }: Props) {
  return (
    <Container>
      <Avatar src={resolveAssetUrl(persona.themeTokens.avatarUrl)} alt={persona.name} />
      <Text>
        <Label>Reading with</Label>
        <Name>{persona.name}</Name>
      </Text>
    </Container>
  )
}

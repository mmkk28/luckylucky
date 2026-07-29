import type { Persona } from '../../../lib/personas/types.js'
import { Container, AvatarWrapper, Avatar, Label, Name, Text } from './PersonaHeader.styles'

type Props = {
  persona: Persona
}

export function PersonaHeader({ persona }: Props) {
  return (
    <Container>
      <AvatarWrapper>
        <Avatar src={persona.themeTokens.avatarUrl} alt={persona.name} />
      </AvatarWrapper>
      <Text>
        <Label>Reading with</Label>
        <Name>{persona.name}</Name>
      </Text>
    </Container>
  )
}

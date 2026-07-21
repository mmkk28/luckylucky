import { Grid, Card, ModeTitle, ModeDesc } from './ModePicker.styles'

export type ReadingMode = 'quick' | 'intense'

type Props = {
  onSelect: (mode: ReadingMode) => void
}

export function ModePicker({ onSelect }: Props) {
  return (
    <Grid>
      <Card onClick={() => onSelect('quick')}>
        <ModeTitle>Quick</ModeTitle>
        <ModeDesc>One card. Fast insight. Under a minute.</ModeDesc>
      </Card>
      <Card onClick={() => onSelect('intense')}>
        <ModeTitle>Intense</ModeTitle>
        <ModeDesc>Three cards. Past, present, future. Take your time.</ModeDesc>
      </Card>
    </Grid>
  )
}

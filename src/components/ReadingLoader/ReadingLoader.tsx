import { Wrapper, Crystal, Message } from './ReadingLoader.styles'

export function ReadingLoader() {
  return (
    <Wrapper aria-live="polite" aria-label="Loading your reading">
      <Crystal>✦</Crystal>
      <Message>The cards are speaking…</Message>
    </Wrapper>
  )
}

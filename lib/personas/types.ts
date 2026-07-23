export type ThemeTokens = {
  palette: [string, string, string]
  paletteHighContrast: [string, string, string]
  font: string
  background: string
  animationPace: string
  ambientAnimations: string[]
  avatarUrl: string
  backgroundUrl: string
  cardFilter: string
}

export type Persona = {
  id: string
  name: string
  caption: string
  errorLine: string
  labelColor: string
  toneDescriptors: string[]
  speechQuirks: string[]
  catchphrases: string[]
  forbiddenTopics: string[]
  declineLine: string
  signOffLine: string
  themeTokens: ThemeTokens
}

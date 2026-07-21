export type Question = {
  id: string
  text: string
}

export type Category = {
  id: string
  label: string
  emoji: string
  surpriseMe?: true
  questions?: Question[]
}

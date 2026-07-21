import type { Category } from '../../../lib/categories/types.js'
import { Grid, Card, Emoji } from './CategoryPicker.styles'

type Props = {
  categories: Category[]
  onSelect: (categoryId: string) => void
}

export function CategoryPicker({ categories, onSelect }: Props) {
  return (
    <Grid>
      {categories.map((category) => (
        <Card key={category.id} onClick={() => onSelect(category.id)}>
          <Emoji>{category.emoji}</Emoji>
          {category.label}
        </Card>
      ))}
    </Grid>
  )
}

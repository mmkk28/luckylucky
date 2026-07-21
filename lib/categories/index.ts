import { createRequire } from 'module'
import type { Category } from './types.js'

const require = createRequire(import.meta.url)
const categories: Category[] = require('../../docs/categories.json')

export function getCategories(): Category[] {
  return categories
}

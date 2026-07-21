import { createRequire } from 'module'
import type { Persona } from './types.js'

const require = createRequire(import.meta.url)
const personas: Persona[] = require('../../docs/persona-schemas-final.json')

export function getPersonas(): Persona[] {
  return personas
}

export function getPersonaById(id: string): Persona | undefined {
  return personas.find((persona) => persona.id === id)
}

export type { Persona }

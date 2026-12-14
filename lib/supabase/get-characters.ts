import { Character } from "../../types/character"
import { supabase } from "./client"
type CharactersRow = {
  id: number
  name: string
  character_categories: { name: string }
}

export async function getCharacters(): Promise<Character[]> {
  const { data, error } = await supabase
    .from("characters")
    .select(
      `
    id,
    name,
    character_categories (name)
  `
    )
    .order("id")
    .overrideTypes<CharactersRow[]>()

  if (error) {
    throw new Error(error.message)
  }

  return data.map((characters) => ({
    id: characters.id,
    name: characters.name,
    category: characters.character_categories.name,
  }))
}

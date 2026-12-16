import { supabase } from "./client"

export async function getPersonality(name: string) {
  const { data, error } = await supabase
    .from("personality _insight")
    .select(
      `
        id,
        created_at,
        archetype,
        tags,
        description,
        users (id,name)
      `
    )
    .eq("user_id", name)
    .maybeSingle()

  if (error) throw error

  return data
}

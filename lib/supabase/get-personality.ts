import { supabase } from "./client"

import { Personality } from "@/lib/openai/generate-personality"

export async function getPersonality(
  name: string
): Promise<Personality | null> {
  const { data, error } = await supabase
    .from("personality_insight")
    .select(
      `
      archetype,
      tags,
      description,
      users!inner ()
    `
    )
    .eq("users.name", name)
    .maybeSingle()

  if (error) throw error

  return data
}

import { useQuery } from "@tanstack/react-query"
import { supabase } from "../../lib/supabase/client"
import type { Personality } from "@/lib/openai/generate-personality"

export function useGetPersonality(name: string) {
  return useQuery({
    queryKey: ["personality", name],
    queryFn: () => getPersonality(name),
  })
}

async function getPersonality(name: string): Promise<Personality | null> {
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

import { Personality } from "@/lib/openai/generate-personality"

import { supabase } from "./client"

export async function savePersonality({
  userName,
  personality,
}: {
  userName: string
  personality: Personality
}) {
  const { data: user, error: userError } = await supabase
    .from("users")
    .select("id")
    .eq("name", userName)
    .single()

  if (userError) throw userError

  const { data, error } = await supabase
    .from("personality_insight")
    .upsert(
      {
        user_id: user.id,
        ...personality,
      },
      {
        onConflict: "user_id",
      }
    )
    .select()
    .single()

  if (error) {
    console.error("Supabase error:", error)
    throw error
  }

  return data
}

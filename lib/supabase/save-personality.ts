import { PersonalitySchema } from "@/lib/openai/generate-personality"
import { z } from "zod"
import { supabase } from "./client"

export type Personality = z.infer<typeof PersonalitySchema>

export async function savePersonality({
  userId,
  personality,
}: {
  userId: string
  personality: Personality
}) {
  const { data, error } = await supabase
    .from("personality_insights")
    .upsert(
      {
        user_id: userId,
        ...personality,
      },
      {
        onConflict: "user_id",
      }
    )
    .select()
    .single()

  if (error) throw error

  return data
}

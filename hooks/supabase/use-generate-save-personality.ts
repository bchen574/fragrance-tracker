import { useMutation, useQueryClient } from "@tanstack/react-query"
import {
  generatePersonality,
  type PersonalityInput,
  type Personality,
} from "@/lib/openai/generate-personality"
import { supabase } from "../../lib/supabase/client"

async function savePersonality({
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

export function useGenerateAndSavePersonality() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({
      userName,
      input,
    }: {
      userName: string
      input: PersonalityInput
    }) => {
      console.log("2. Received input:", input)
      const personality = await generatePersonality(input)
      console.log("3. Generated personality:", personality)

      return savePersonality({ userName, personality })
    },
    onSuccess: (_data, { userName }) => {
      return queryClient.invalidateQueries({
        queryKey: ["personality", userName],
      })
    },
  })
}

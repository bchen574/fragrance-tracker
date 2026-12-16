import { useMutation, useQueryClient } from "@tanstack/react-query"
import {
  generatePersonality,
  PersonalityInput,
} from "@/lib/openai/generate-personality"
import { savePersonality } from "@/lib/supabase/save-personality"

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

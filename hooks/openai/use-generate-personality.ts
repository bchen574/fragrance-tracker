import { useMutation } from "@tanstack/react-query"
import { generatePersonality } from "@/lib/openai/generate-personality"

export function useGeneratePersonality() {
  return useMutation({
    mutationFn: generatePersonality,
  })
}

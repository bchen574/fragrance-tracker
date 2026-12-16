import { useMutation, useQueryClient } from "@tanstack/react-query"
import { savePersonality } from "@/lib/supabase/save-personality"

export function useSavePersonality() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: savePersonality,
    onSuccess: () => {
      return queryClient.invalidateQueries({
        queryKey: ["personality"],
      })
    },
    onError: (error) => {
      console.error("Failed to save personality:", error.message)
    },
  })
}

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { deleteFragrance } from "@/lib/supabase/delete-fragrance"

export function useDeleteFragrance() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteFragrance,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["fragranceList"] })
    },
  })
}

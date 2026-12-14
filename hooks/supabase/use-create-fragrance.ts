import { useMutation, useQueryClient } from "@tanstack/react-query"
import {
  createFragrance,
  PartialFragranceSaveError,
  type CreateFragranceInput,
} from "@/lib/supabase/create-fragrance"

export function useCreateFragrance() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({
      data,
      partialSave,
    }: {
      data: CreateFragranceInput
      partialSave: PartialFragranceSaveError | null
    }) => (partialSave ? partialSave.retry() : createFragrance(data)),
    retry: false,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["fragranceList"] }),
    onError: (error) => {
      if (error instanceof PartialFragranceSaveError) {
        void queryClient.invalidateQueries({ queryKey: ["fragranceList"] })
      }
    },
  })
}

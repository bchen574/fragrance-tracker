import { useMutation, useQueryClient } from "@tanstack/react-query"
import {
  updateFragranceAccords,
  updateFragranceCharacters,
  updateFragranceIdentity,
  updateFragranceReviews,
} from "@/lib/fragrances"
import type { Fragrance, ReviewUpdate } from "@/types/fragrance"

export function useUpdateFragrance() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({
      fragranceId,
      accordIds,
      characterIds,
      reviews,
      identity,
    }: {
      fragranceId: number
      accordIds: number[]
      characterIds: number[]
      reviews: ReviewUpdate[]
      identity?: Pick<Fragrance, "name" | "brand">
    }) => {
      await updateFragranceAccords(fragranceId, accordIds)
      await updateFragranceCharacters(fragranceId, characterIds)
      await updateFragranceReviews(fragranceId, reviews)
      if (identity) await updateFragranceIdentity(fragranceId, identity)
    },
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: ["fragranceList"],
      }),
  })
}

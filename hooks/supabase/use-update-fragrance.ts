import { useMutation, useQueryClient } from "@tanstack/react-query"
import {
  updateFragranceAccords,
  updateFragranceCharacters,
  updateFragranceIdentity,
  updateFragranceReviews,
} from "@/lib/supabase/update-fragrance"
import type {
  Fragrance,
  FragranceAccord,
  ReviewDrafts,
} from "@/types/fragrance"

export function useUpdateFragrance() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({
      fragranceId,
      accords,
      characterIds,
      reviews,
      existingReviews,
      identity,
    }: {
      fragranceId: number
      accords: FragranceAccord[]
      characterIds: number[]
      reviews: ReviewDrafts
      existingReviews?: Fragrance["reviews"]
      identity?: Pick<Fragrance, "name" | "brand">
    }) => {
      await updateFragranceAccords(fragranceId, accords)
      await updateFragranceCharacters(fragranceId, characterIds)
      await updateFragranceReviews(fragranceId, reviews, existingReviews)
      if (identity) await updateFragranceIdentity(fragranceId, identity)
    },
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: ["fragranceList"],
      }),
  })
}

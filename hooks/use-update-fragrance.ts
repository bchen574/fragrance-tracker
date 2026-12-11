import { useMutation, useQueryClient } from "@tanstack/react-query"
import {
  updateFragranceAccords,
  updateFragranceCharacters,
  updateFragranceIdentity,
  updateFragranceReviews,
} from "@/lib/fragrances"
import type {
  Fragrance,
  FragranceAccord,
  ReviewUpdate,
} from "@/types/fragrance"

export function useUpdateFragrance() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async ({
      fragranceId,
      accords,
      characterIds,
      reviews,
      identity,
    }: {
      fragranceId: number
      accords: FragranceAccord[]
      characterIds: number[]
      reviews: ReviewUpdate[]
      identity?: Pick<Fragrance, "name" | "brand">
    }) => {
      await updateFragranceAccords(fragranceId, accords)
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

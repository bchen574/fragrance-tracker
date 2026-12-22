import { useMutation, useQueryClient } from "@tanstack/react-query"
import { supabase } from "../../lib/supabase/client"
import type {
  Fragrance,
  FragranceAccord,
  ReviewDrafts,
} from "@/types/fragrance"

const reviewers = [
  { name: "Brian", id: 1 },
  { name: "Cathy", id: 2 },
] as const

async function updateFragranceIdentity(
  fragranceId: number,
  identity: Pick<Fragrance, "name" | "brand">
) {
  const { error } = await supabase
    .from("fragrances")
    .update(identity)
    .eq("id", fragranceId)
    .select("id")
    .single()

  if (error)
    throw new Error(`Could not update name and brand. ${error.message}`)
}

export async function updateFragranceAccords(
  fragranceId: number,
  accords: FragranceAccord[]
) {
  const { error: deleteError } = await supabase
    .from("fragrance_accords")
    .delete()
    .eq("fragrance_id", fragranceId)

  if (deleteError) {
    throw new Error(`Could not remove existing accords. ${deleteError.message}`)
  }

  if (accords.length === 0) return

  const { error: insertError } = await supabase
    .from("fragrance_accords")
    .insert(
      accords.map(({ id, strength }) => ({
        fragrance_id: fragranceId,
        accord_id: id,
        strength,
      }))
    )

  if (insertError) {
    throw new Error(`Could not save accords. ${insertError.message}`)
  }
}

export async function updateFragranceCharacters(
  fragranceId: number,
  characterIds: number[]
) {
  const { error: deleteError } = await supabase
    .from("fragrance_characters")
    .delete()
    .eq("fragrance_id", fragranceId)

  if (deleteError) {
    throw new Error(
      `Could not remove existing characters. ${deleteError.message}`
    )
  }

  if (characterIds.length === 0) return

  const { error: insertError } = await supabase
    .from("fragrance_characters")
    .insert(
      characterIds.map((characterId) => ({
        fragrance_id: fragranceId,
        character_id: characterId,
      }))
    )

  if (insertError) {
    throw new Error(`Could not save characters. ${insertError.message}`)
  }
}

export async function updateFragranceReviews(
  fragranceId: number,
  drafts: ReviewDrafts,
  existingReviews: Fragrance["reviews"] = []
) {
  const rows = reviewers.flatMap(({ name, id }) => {
    const { text, liked } = drafts[name]
    const hasExistingReview = existingReviews.some(
      (review) => review.user === name
    )

    if (!liked && !text.trim() && !hasExistingReview) {
      return []
    }

    return [
      { fragrance_id: fragranceId, user_id: id, review: text, like: liked },
    ]
  })

  if (rows.length === 0) return

  const { error } = await supabase.from("reviews").upsert(rows, {
    onConflict: "fragrance_id,user_id",
  })

  if (error) {
    throw new Error(`Could not save reviews. ${error.message}`)
  }
}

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

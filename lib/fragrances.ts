import { supabase } from "./supabase"
import {
  defaultAccordStrength,
  type AccordStrength,
} from "@/types/accord"
import type {
  Fragrance,
  FragranceAccord,
  ReviewDrafts,
  ReviewUpdate,
} from "@/types/fragrance"

export async function updateFragranceIdentity(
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

export async function deleteFragrance(fragranceId: number) {
  const { data, error } = await supabase
    .from("fragrances")
    .delete()
    .eq("id", fragranceId)
    .select("id")
    .maybeSingle()

  if (error) throw new Error(error.message)
  if (!data) throw new Error("The fragrance could not be deleted.")
}

export type CreateFragranceInput = {
  name: string
  brand: string
  accords: FragranceAccord[]
  characterIds: number[]
  reviews: ReviewDrafts
}

const reviewers = [
  { name: "Brian", id: 1 },
  { name: "Cathy", id: 2 },
] as const

export function getReviewUpdates(
  drafts: ReviewDrafts,
  existingReviews: Fragrance["reviews"] = []
): ReviewUpdate[] {
  return reviewers
    .filter(({ name }) => {
      const { liked, text } = drafts[name]
      return (
        liked ||
        text.trim() ||
        existingReviews.some((review) => review.user === name)
      )
    })
    .map(({ name, id }) => ({ user_id: id, ...drafts[name] }))
}

export class PartialFragranceSaveError extends Error {
  constructor(
    error: unknown,
    readonly retry: () => Promise<number>
  ) {
    super(
      error instanceof Error
        ? error.message
        : "Could not save fragrance details."
    )
  }
}

async function saveFragranceDetails(
  fragranceId: number,
  pendingUpdates: (() => Promise<void>)[]
): Promise<number> {
  for (const [index, update] of pendingUpdates.entries()) {
    try {
      await update()
    } catch (error) {
      throw new PartialFragranceSaveError(error, () =>
        saveFragranceDetails(fragranceId, pendingUpdates.slice(index))
      )
    }
  }

  return fragranceId
}

export async function createFragrance({
  name,
  brand,
  accords,
  characterIds,
  reviews,
}: CreateFragranceInput) {
  const { data, error } = await supabase
    .from("fragrances")
    .insert({ name: name.trim(), brand: brand.trim() })
    .select("id")
    .single()

  if (error) {
    throw new Error(error.message)
  }

  const fragranceId: number = data.id
  const reviewUpdates = getReviewUpdates(reviews)

  const updates: (() => Promise<void>)[] = []
  if (accords.length) {
    updates.push(() => updateFragranceAccords(fragranceId, accords))
  }
  if (characterIds.length) {
    updates.push(() => updateFragranceCharacters(fragranceId, characterIds))
  }
  if (reviewUpdates.length) {
    updates.push(() => updateFragranceReviews(fragranceId, reviewUpdates))
  }

  return saveFragranceDetails(fragranceId, updates)
}

type FragranceRow = {
  id: number
  brand: string
  name: string
  fragrance_accords: {
    strength: AccordStrength | null
    accords: { id: number; name: string }
  }[]
  fragrance_characters: {
    characters: { id: number; name: string }
  }[]
  reviews: {
    review: string | null
    like: boolean | null
    users: { name: string }
  }[]
}

export async function getFragrances(): Promise<Fragrance[]> {
  const { data, error } = await supabase
    .from("fragrances")
    .select(
      `
    id,
    brand,
    name,
    fragrance_accords (strength, accords (id, name)),
    fragrance_characters (characters (id, name)),
    reviews (review, like, users (name))
  `
    )
    .order("id")
    .overrideTypes<FragranceRow[]>()

  if (error) {
    throw new Error(error.message)
  }

  return data
    .map((fragrance) => ({
      id: fragrance.id,
      brand: fragrance.brand,
      name: fragrance.name,

      accords: fragrance.fragrance_accords.map((item) => ({
        id: item.accords.id,
        name: item.accords.name,
        strength: item.strength ?? defaultAccordStrength,
      })),

      characters: fragrance.fragrance_characters.map((item) => ({
        id: item.characters.id,
        name: item.characters.name,
      })),

      reviews: fragrance.reviews.map((review) => ({
        user: review.users.name,
        text: review.review ?? "",
        liked: review.like,
      })),
    }))
    .sort((a, b) => a.brand.localeCompare(b.brand))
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
  reviews: ReviewUpdate[]
) {
  if (reviews.length === 0) return

  const { error } = await supabase.from("reviews").upsert(
    reviews.map((review) => ({
      fragrance_id: fragranceId,
      user_id: review.user_id,
      review: review.text,
      like: review.liked,
    })),
    {
      onConflict: "fragrance_id,user_id",
    }
  )

  if (error) {
    throw new Error(`Could not save reviews. ${error.message}`)
  }
}

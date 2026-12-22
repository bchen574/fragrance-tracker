import { useMutation, useQueryClient } from "@tanstack/react-query"
import { supabase } from "../../lib/supabase/client"
import {
  updateFragranceAccords,
  updateFragranceCharacters,
  updateFragranceReviews,
} from "./use-update-fragrance"
import type { FragranceAccord, ReviewDrafts } from "@/types/fragrance"

export type CreateFragranceInput = {
  name: string
  brand: string
  accords: FragranceAccord[]
  characterIds: number[]
  reviews: ReviewDrafts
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

async function createFragrance({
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

  const updates: (() => Promise<void>)[] = []
  if (accords.length) {
    updates.push(() => updateFragranceAccords(fragranceId, accords))
  }
  if (characterIds.length) {
    updates.push(() => updateFragranceCharacters(fragranceId, characterIds))
  }
  updates.push(() => updateFragranceReviews(fragranceId, reviews))

  return saveFragranceDetails(fragranceId, updates)
}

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

import { useQuery } from "@tanstack/react-query"
import { supabase } from "../../lib/supabase/client"
import { defaultAccordStrength, type AccordStrength } from "@/types/accord"
import type { Fragrance } from "@/types/fragrance"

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

async function getFragrances(): Promise<Fragrance[]> {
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

export function useFragrances() {
  return useQuery({
    queryKey: ["fragranceList"],
    queryFn: getFragrances,
  })
}

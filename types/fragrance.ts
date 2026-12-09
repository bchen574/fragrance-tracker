import type { Accord } from "./accord"
import type { Character } from "./character"

export type Fragrance = {
  id: number
  brand: string
  name: string
  accords: Pick<Accord, "id" | "name">[]
  characters?: Pick<Character, "id" | "name">[]
  reviews?: Review[]
}

export type Review = {
  user: string
  text: string
  liked: boolean | null
}

export type ReviewDraft = {
  text: string
  liked: boolean
}

export type ReviewDrafts = Record<"Brian" | "Cathy", ReviewDraft>

export type ReviewUpdate = ReviewDraft & {
  user_id: number
}

export type Accord = {
  id: number
  name: string
  category: string
}

export type AccordCategory = {
  id: number
  name: string
}

export const accordStrengths = ["low", "medium", "high"] as const
export type AccordStrength = (typeof accordStrengths)[number]

export const defaultAccordStrength: AccordStrength = "medium"

export type AccordSelection = {
  id: Accord["id"]
  strength: AccordStrength
}

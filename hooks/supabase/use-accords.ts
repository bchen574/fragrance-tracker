import { useQuery } from "@tanstack/react-query"
import { supabase } from "../../lib/supabase/client"
import type { Accord, AccordCategory } from "@/types/accord"

export function useAccords() {
  return useQuery({
    queryKey: ["accords"],
    queryFn: getAccords,
    staleTime: Infinity,
  })
}

type AccordsRow = {
  id: number
  name: string
  accord_categories: { name: string }
}

async function getAccords(): Promise<Accord[]> {
  const { data, error } = await supabase
    .from("accords")
    .select(
      `
    id,
    name,
    accord_categories (name)
  `
    )
    .order("id")
    .overrideTypes<AccordsRow[]>()

  if (error) {
    throw new Error(error.message)
  }

  return data.map((accords) => ({
    id: accords.id,
    name: accords.name,
    category: accords.accord_categories.name,
  }))
}

export async function getAccordCategories(): Promise<AccordCategory[]> {
  const { data, error } = await supabase
    .from("accord_categories")
    .select(
      `
    id,
    name
  `
    )
    .order("id")
    .overrideTypes<AccordCategory[]>()
  console.log(JSON.stringify(data, null, 2))

  if (error) {
    throw new Error(error.message)
  }

  return data
}

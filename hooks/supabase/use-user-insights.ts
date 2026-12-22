import { supabase } from "../../lib/supabase/client"
import { useQuery } from "@tanstack/react-query"

export async function getUserInsights(name: string) {
  const { data, error } = await supabase
    .from("personality _insight")
    .select(
      `
        id,
        created_at,
        archetype,
        tags,
        description,
        users (id,name)
      `
    )
    .eq("user_id", name)
    .maybeSingle()

  if (error) throw error

  return data
}

//Liked Accord Categories

export type LikedAccordCategory = {
  name: string
  count: number
}

async function getLikedAccordCategories(
  userName: string
): Promise<LikedAccordCategory[]> {
  const { data, error } = await supabase.rpc("get_liked_accord_categories", {
    user_name: userName,
  })

  if (error) throw new Error(error.message)

  return data
}

export function useLikedAccordCategories(
  userName: Parameters<typeof getLikedAccordCategories>[0]
) {
  return useQuery({
    queryKey: ["likedAccordCategories", userName],
    queryFn: () => getLikedAccordCategories(userName),
    staleTime: Infinity,
  })
}

//Liked Accords

export type LikedAccords = {
  name: string
  count: number
}

async function getLikedAccords(userName: string): Promise<LikedAccords[]> {
  const { data, error } = await supabase.rpc("get_liked_accords", {
    user_name: userName,
  })

  if (error) throw new Error(error.message)

  return data
}

export function useLikedAccords(
  userName: Parameters<typeof getLikedAccords>[0]
) {
  return useQuery({
    queryKey: ["likedAccords", userName],
    queryFn: () => getLikedAccords(userName),
    staleTime: Infinity,
  })
}

//Liked Fragrances as Brand and Name

export type LikedFragrance = {
  name: string
  brand: string
}

async function getLikedFragrances(userName: string): Promise<LikedFragrance[]> {
  const { data, error } = await supabase.rpc("get_liked_fragrances", {
    user_name: userName,
  })

  if (error) throw new Error(error.message)

  return data
}

export function useLikedFragrances(
  userName: Parameters<typeof getLikedFragrances>[0]
) {
  return useQuery({
    queryKey: ["likedFragrances", userName],
    queryFn: () => getLikedFragrances(userName),
    staleTime: Infinity,
  })
}

//Liked Brands

export type LikedBrand = {
  brand: string
  count: number
}

async function getLikedBrands(userName: string): Promise<LikedBrand[]> {
  const { data, error } = await supabase.rpc("get_liked_brands", {
    user_name: userName,
  })

  if (error) throw new Error(error.message)

  return data
}

export function useLikedBrands(userName: Parameters<typeof getLikedBrands>[0]) {
  return useQuery({
    queryKey: ["likedBrands", userName],
    queryFn: () => getLikedBrands(userName),
    staleTime: Infinity,
  })
}

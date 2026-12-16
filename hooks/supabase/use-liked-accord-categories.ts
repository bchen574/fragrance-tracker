import { supabase } from "../../lib/supabase/client"
import { useQuery } from "@tanstack/react-query"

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

export function useGetLikedAccordCategories(
  userName: Parameters<typeof getLikedAccordCategories>[0]
) {
  return useQuery({
    queryKey: ["likedAccordCategories", userName],
    queryFn: () => getLikedAccordCategories(userName),
    staleTime: Infinity,
  })
}

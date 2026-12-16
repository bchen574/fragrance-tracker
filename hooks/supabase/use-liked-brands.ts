import { supabase } from "../../lib/supabase/client"
import { useQuery } from "@tanstack/react-query"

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

export function useGetLikedBrands(
  userName: Parameters<typeof getLikedBrands>[0]
) {
  return useQuery({
    queryKey: ["likedBrands", userName],
    queryFn: () => getLikedBrands(userName),
    staleTime: Infinity,
  })
}

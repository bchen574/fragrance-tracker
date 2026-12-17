import { supabase } from "../../lib/supabase/client"
import { useQuery } from "@tanstack/react-query"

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

export function useGetLikedFragrances(
  userName: Parameters<typeof getLikedFragrances>[0]
) {
  return useQuery({
    queryKey: ["likedFragrances", userName],
    queryFn: () => getLikedFragrances(userName),
    staleTime: Infinity,
  })
}

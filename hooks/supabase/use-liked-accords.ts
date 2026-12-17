import { supabase } from "../../lib/supabase/client"
import { useQuery } from "@tanstack/react-query"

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

export function useGetLikedAccords(
  userName: Parameters<typeof getLikedAccords>[0]
) {
  return useQuery({
    queryKey: ["likedAccords", userName],
    queryFn: () => getLikedAccords(userName),
    staleTime: Infinity,
  })
}

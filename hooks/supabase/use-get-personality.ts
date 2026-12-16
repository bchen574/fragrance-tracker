import { useQuery } from "@tanstack/react-query"
import { getPersonality } from "../../lib/supabase/get-personality"

export function useGetPersonality(name: string) {
  return useQuery({
    queryKey: ["personality", name],
    queryFn: () => getPersonality(name),
  })
}

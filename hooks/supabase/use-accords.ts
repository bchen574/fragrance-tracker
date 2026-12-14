import { useQuery } from "@tanstack/react-query"
import { getAccords } from "@/lib/supabase/get-accords"

export function useAccords() {
  return useQuery({
    queryKey: ["accords"],
    queryFn: getAccords,
    staleTime: Infinity,
  })
}

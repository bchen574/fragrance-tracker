import { useQuery } from "@tanstack/react-query"
import { getCharacters } from "@/lib/characters"

export function useCharacters() {
  return useQuery({
    queryKey: ["characters"],
    queryFn: getCharacters,
    staleTime: Infinity,
  })
}

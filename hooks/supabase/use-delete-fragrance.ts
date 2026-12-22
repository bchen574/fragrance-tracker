import { useMutation, useQueryClient } from "@tanstack/react-query"
import { supabase } from "../../lib/supabase/client"

async function deleteFragrance(fragranceId: number) {
  const { data, error } = await supabase
    .from("fragrances")
    .delete()
    .eq("id", fragranceId)
    .select("id")
    .maybeSingle()

  if (error) throw new Error(error.message)
  if (!data) throw new Error("The fragrance could not be deleted.")
}

export function useDeleteFragrance() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteFragrance,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["fragranceList"] })
    },
  })
}

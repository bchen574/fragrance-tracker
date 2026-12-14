import { supabase } from "./client"

export async function deleteFragrance(fragranceId: number) {
  const { data, error } = await supabase
    .from("fragrances")
    .delete()
    .eq("id", fragranceId)
    .select("id")
    .maybeSingle()

  if (error) throw new Error(error.message)
  if (!data) throw new Error("The fragrance could not be deleted.")
}

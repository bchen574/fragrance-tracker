"use client"

import { FragranceList } from "@/components/fragrance-list"

import { useFragrances } from "@/hooks/supabase/use-fragrances"

export default function Page() {
  const { data: fragrances = [] } = useFragrances()

  return (
    <div className="flex min-h-svh w-full flex-col items-center">
      <FragranceList fragrances={fragrances} />
    </div>
  )
}

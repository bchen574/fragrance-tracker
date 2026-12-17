"use client"

import { useState } from "react"
import { FragranceCard } from "./fragrance-card"
import type { Fragrance } from "@/types/fragrance"
import { Toggle } from "@/components/ui/toggle"
import { Heart } from "lucide-react"
import { AddFragranceDrawer } from "./add-edit/add-fragrance-drawer"

type User = "Brian" | "Cathy"

type FragranceFilters = {
  brand?: string
  accord?: string
  character?: string
  likedBy?: User[]
}

function filterFragrances(
  fragrances: Fragrance[],
  filters: FragranceFilters
): Fragrance[] {
  return fragrances.filter((fragrance) => {
    if (filters.brand && fragrance.brand !== filters.brand) {
      return false
    }

    if (
      filters.accord &&
      !fragrance.accords.some((accord) => accord.name === filters.accord)
    ) {
      return false
    }

    if (
      filters.character &&
      !fragrance.characters?.some(
        (character) => character.name === filters.character
      )
    ) {
      return false
    }

    if (
      filters.likedBy &&
      !filters.likedBy.every((user) =>
        fragrance.reviews?.some(
          (review) => review.user === user && review.liked === true
        )
      )
    ) {
      return false
    }

    return true
  })
}

export function FragranceList({ fragrances }: { fragrances: Fragrance[] }) {
  const [activeFilters, setActiveFilters] = useState<FragranceFilters>({})

  function toggleLikedBy(user: User) {
    setActiveFilters((prev) => {
      const likedBy = prev.likedBy ?? []

      return {
        ...prev,
        likedBy: likedBy.includes(user)
          ? likedBy.filter((u) => u !== user)
          : [...likedBy, user],
      }
    })
  }

  const filteredFragrances = filterFragrances(fragrances, activeFilters)
  const groupedFragrances = Object.groupBy(
    filteredFragrances,
    (fragrance) => fragrance.brand
  )

  return (
    <div className="flex w-full max-w-5xl flex-col gap-4 p-4 md:px-6 lg:px-6">
      <div className="flex flex-row flex-wrap gap-2">
        <Toggle
          className="bg-card"
          variant="outline"
          size="sm"
          pressed={activeFilters.likedBy?.includes("Brian") ?? false}
          onPressedChange={() => toggleLikedBy("Brian")}
        >
          <Heart className="group-aria-pressed/toggle:fill-primary group-aria-pressed/toggle:stroke-primary" />
          Liked by Brian
        </Toggle>

        <Toggle
          className="bg-card"
          variant="outline"
          size="sm"
          pressed={activeFilters.likedBy?.includes("Cathy") ?? false}
          onPressedChange={() => toggleLikedBy("Cathy")}
        >
          <Heart className="group-aria-pressed/toggle:fill-primary group-aria-pressed/toggle:stroke-primary" />
          Liked by Cathy
        </Toggle>

        <AddFragranceDrawer />
      </div>

      {Object.entries(groupedFragrances).map(([brand, group]) => (
        <div key={brand} className="flex flex-col gap-3 pb-4">
          <h2 className="text-xs text-muted-foreground">
            {brand} ({group?.length})
          </h2>

          {group?.map((fragrance) => (
            <FragranceCard key={fragrance.id} {...fragrance} />
          ))}
        </div>
      ))}
    </div>
  )
}

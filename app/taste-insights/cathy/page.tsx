"use client"
import { CircleCheckIcon, Heart } from "lucide-react"
import { useFragrances } from "@/hooks/supabase/use-fragrances"
import { useAccords } from "@/hooks/supabase/use-accords"
import { useGetPersonality } from "../../../hooks/supabase/use-get-personality"
import { Button } from "@/components/ui/button"
import { generatePersonality } from "@/lib/openai/generate-personality"

import { StatisticChartCard } from "@/components/user-insights/statistics-card"
import { savePersonality } from "@/lib/supabase/save-personality"
import { useSavePersonality } from "@/hooks/supabase/use-save-personality"

function StatisticCard({ metric, value }: { metric: string; value: number }) {
  const iconDisplay =
    metric === "tried" ? (
      <CircleCheckIcon size={16} />
    ) : metric === "liked" ? (
      <Heart size={16} />
    ) : null

  const titleLabel =
    metric === "tried" ? "Tried" : metric === "liked" ? "Liked" : null

  return (
    <div className="flex-1 rounded-2xl border border-border bg-card p-4">
      <div className="flex justify-between">
        <h1 className="text-muted-foreground">{titleLabel}</h1>

        <div className="rounded-md bg-mauve-700 p-2">{iconDisplay}</div>
      </div>
      <p className="text-3xl font-light">{value}</p>
    </div>
  )
}

export default function Page() {
  const user = "Cathy"
  const { data: fragrances = [] } = useFragrances()
  const { data: allAccords = [] } = useAccords()
  const triedFragrances = fragrances.filter((fragrance) =>
    fragrance.reviews?.some((review) => review.user === user)
  )

  const likedFragrances = fragrances.filter((fragrance) =>
    fragrance.reviews?.some((review) => review.user === user && review.liked)
  )

  const likedBrandsData = Object.entries(
    likedFragrances
      .map((fragrance) => fragrance.brand)
      .reduce<Record<string, number>>((counts, brand) => {
        counts[brand] = (counts[brand] ?? 0) + 1
        return counts
      }, {})
  )
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
  const likedAccords = likedFragrances.flatMap(
    (likedFragrance) => likedFragrance.accords
  )

  const accordCounts = likedAccords.reduce<Record<string, number>>(
    (acc, accord) => {
      acc[accord.name] = (acc[accord.name] ?? 0) + 1
      return acc
    },
    {}
  )

  const accordsChartData = Object.entries(accordCounts)
    .map(([name, count]) => ({
      name: name,
      count: count,
    }))
    .sort((a, b) => b.count - a.count)

  const categoryCounts = accordsChartData.reduce<Record<string, number>>(
    (acc, item) => {
      const category =
        allAccords.find((accord) => accord.name === item.name)?.category ??
        "Other"

      acc[category] = (acc[category] ?? 0) + item.count

      return acc
    },
    {}
  )

  const categoryChartData = Object.entries(categoryCounts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)

  const characterCounts = likedFragrances
    .flatMap((fragrance) => fragrance.characters ?? [])
    .reduce<Record<string, number>>((counts, character) => {
      counts[character.name] = (counts[character.name] ?? 0) + 1
      return counts
    }, {})

  const characterChartData = Object.entries(characterCounts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)

  const { data: personality } = useGetPersonality(user)
  const { archetype, tags, description } = personality ?? {}

  console.log(likedBrandsData)

  async function refreshPersonality() {
    const generatedPersonality = await generatePersonality(user)

    useSavePersonality({
      userId: user,
      personality: generatedPersonality,
    })
  }

  return (
    <main className="flex w-full flex-col gap-6 px-4 pt-6 md:px-6">
      <header className="space-y-1">
        <h1 className="text-xl">Taste Insights</h1>
      </header>

      <div className="flex flex-col gap-4 pb-8">
        <section className="flex-1">
          <h2 className="pb-5 text-lg">Fragrance Profile</h2>
          <span className="flex flex-col gap-4">
            <div className="flex-1 rounded-2xl border border-border bg-card p-4">
              {personality ? (
                <span>
                  <h1 className="pb-3 text-muted-foreground">Archetype</h1>
                  <p className="text-muted-foreground">{archetype}</p>
                  <p className="text-muted-foreground">{tags}</p>
                  <p className="text-muted-foreground">{description}</p>
                </span>
              ) : (
                <div className="space-y-4">
                  <p className="text-muted-foreground">No personality found</p>
                  <Button onClick={() => generatePersonality(user)}>
                    Generate Personality
                  </Button>
                </div>
              )}
            </div>
          </span>
        </section>

        <section className="flex-1">
          <h2 className="pb-5 text-lg">Engagement</h2>
          <div className="flex gap-4">
            <StatisticCard metric="tried" value={triedFragrances.length} />
            <StatisticCard metric="liked" value={likedFragrances.length} />
          </div>
        </section>

        <section>
          <h2 className="pb-5 text-lg">Preferences</h2>
          <div className="columns-1 gap-4 *:mb-4 md:columns-2">
            <StatisticChartCard metric="Brands" chartData={likedBrandsData} />
            <StatisticChartCard
              metric="Accords"
              chartData={categoryChartData}
            />
            <StatisticChartCard
              metric="Characters"
              chartData={characterChartData}
            />
          </div>
        </section>
      </div>
    </main>
  )
}

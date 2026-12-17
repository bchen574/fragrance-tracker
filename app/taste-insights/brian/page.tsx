"use client"

// Icons
import { CircleCheckIcon, Heart } from "lucide-react"

import ReactMarkdown from "react-markdown"

// UI components
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { StatisticChartCard } from "@/components/user-insights/statistics-card"
import { RefreshPersonalityDialog } from "@/components/user-insights/refresh-personality-dialog"

// Query hooks
import { useFragrances } from "@/hooks/supabase/use-fragrances"
import { useGetPersonality } from "@/hooks/supabase/use-get-personality"
import { useGetLikedBrands } from "@/hooks/supabase/use-liked-brands"
import { useGetLikedAccordCategories } from "@/hooks/supabase/use-liked-accord-categories"

// Mutation hooks
import { useGenerateAndSavePersonality } from "@/hooks/supabase/use-generate-save-personality"
import { useGetLikedFragrances } from "@/hooks/supabase/use-liked-fragrances"
import { useGetLikedAccords } from "@/hooks/supabase/use-liked-accords"

// ─────────────────────────────────────
// Local components
// ─────────────────────────────────────

// Displays an individual engagement metric.
function StatisticCard({
  metric,
  value,
}: {
  metric: "tried" | "liked"
  value: number
}) {
  const iconDisplay =
    metric === "tried" ? <CircleCheckIcon size={16} /> : <Heart size={16} />

  const titleLabel = metric === "tried" ? "Tried" : "Liked"

  return (
    <div className="flex-1 rounded-2xl border border-border bg-card p-4">
      <div className="flex justify-between">
        <p className="text-muted-foreground">{titleLabel}</p>

        <div className="rounded-md bg-mauve-700 p-2">{iconDisplay}</div>
      </div>

      <p className="text-3xl font-light">{value}</p>
    </div>
  )
}

// ─────────────────────────────────────
// Taste Insights page
// ─────────────────────────────────────

export default function Page() {
  const user = "Brian"

  // ── Data fetching ──────────────────
  // Retrieve fragrances, preference statistics, and saved personality.

  const { data: fragrances = [] } = useFragrances()

  const { data: likedBrandsData = [], isSuccess: isBrandsReady } =
    useGetLikedBrands(user)

  const { data: likedAccords = [], isSuccess: isAccordsReady } =
    useGetLikedAccords(user)

  const {
    data: likedAccordCategoriesData = [],
    isSuccess: isAccordsCatgoriesReady,
  } = useGetLikedAccordCategories(user)

  const { data: likedFragrances = [], isSuccess: isLikedReady } =
    useGetLikedFragrances(user)

  const { data: personality, isPending: personalityPending } =
    useGetPersonality(user)

  // ── Mutations ──────────────────────
  // Generate a personality through OpenAI and save it to Supabase.

  const generateAndSave = useGenerateAndSavePersonality()

  // ── Engagement statistics ──────────
  // Derive tried and liked fragrances from the user's reviews.

  const triedFragrances = fragrances.filter((fragrance) =>
    fragrance.reviews?.some((review) => review.user === user)
  )

  // ── Chart data ─────────────────────
  // Transform query results into the chart component's expected format.

  const likedBrandsChartData = likedBrandsData.map(({ brand, count }) => ({
    name: brand,
    count,
  }))

  // ── Personality generation ─────────
  // Prepare AI input and determine whether generation is available.

  const input = {
    likedBrandsData,
    likedAccordCategoriesData,
    likedFragrances,
    likedAccords,
  }

  const canGenerate =
    isBrandsReady &&
    isAccordsCatgoriesReady &&
    isAccordsReady &&
    isLikedReady &&
    likedBrandsData.length > 0 &&
    likedAccordCategoriesData.length > 0

  const { archetype, tags, description } = personality ?? {}

  // ── Event handlers ─────────────────
  // Trigger the generation and saving mutation.

  function handleGeneratePersonality() {
    console.log("1. Mutation arguments:", {
      userName: user,
      input,
    })

    generateAndSave.mutate({
      userName: user,
      input: input,
    })
  }

  // ── Page layout ────────────────────

  return (
    <main className="flex w-full flex-col gap-6 px-4 pt-6 md:px-6">
      <header className="space-y-1">
        <h1 className="text-xl">{user}&apos;s Taste Insights</h1>
      </header>

      <div className="flex flex-col gap-4 pb-8">
        <div className="flex flex-row gap-4">
          <StatisticCard metric="tried" value={triedFragrances.length} />

          <StatisticCard metric="liked" value={likedFragrances.length} />
        </div>
        {/* Preference charts */}
        <section>
          <div className="columns-1 gap-4 *:mb-4 *:break-inside-avoid md:columns-2">
            <section className="flex-1">
              <div className="rounded-2xl border border-border bg-card p-4">
                {personality ? (
                  <div className="flex flex-col gap-2">
                    <p className="pb-2 text-xl">{archetype}</p>

                    <div className="flex flex-wrap gap-2">
                      {tags?.map((tag: string) => (
                        <Badge key={tag} variant="outline">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <div className="mt-2 leading-relaxed [&_a]:text-xs [&_a]:text-muted-foreground [&_a]:underline [&_a:hover]:text-foreground [&_p]:mb-4 [&_p]:text-sm [&_p]:text-foreground/80 [&_p:last-child]:mb-0">
                      <ReactMarkdown>{description}</ReactMarkdown>
                    </div>
                    <RefreshPersonalityDialog
                      disabled={!canGenerate}
                      isPending={generateAndSave.isPending}
                      onConfirm={handleGeneratePersonality}
                    />
                  </div>
                ) : personalityPending ? (
                  <div className="min-h-100"></div>
                ) : (
                  <div className="space-y-4">
                    <p className="text-muted-foreground">Not yet generated.</p>

                    <Button
                      disabled={!canGenerate || generateAndSave.isPending}
                      onClick={handleGeneratePersonality}
                    >
                      {generateAndSave.isPending
                        ? "Generating..."
                        : "Generate Personality"}
                    </Button>
                  </div>
                )}
              </div>
            </section>

            <StatisticChartCard
              metric="Brands"
              chartData={likedBrandsChartData}
            />

            <StatisticChartCard
              metric="Accords"
              chartData={likedAccordCategoriesData}
            />
          </div>
        </section>
      </div>
    </main>
  )
}

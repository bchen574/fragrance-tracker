"use client"
import { CircleCheckIcon, Heart } from "lucide-react"
import { useFragrances } from "@/hooks/use-fragrances"
import { useAccords } from "@/hooks/use-accords"

import { Bar, BarChart, XAxis, YAxis, LabelList } from "recharts"

import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
type ChartDataRow = {
  name: string
  count: number
}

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

function StatisticChartCard({
  metric,
  chartData,
}: {
  metric: string
  chartData: ChartDataRow[]
}) {
  const chartConfig = {
    count: {
      label: "Count",
      color: "var(--chart-3)",
    },
  } satisfies ChartConfig

  return (
    <div className="flex-1 rounded-2xl border border-border bg-card p-4">
      <h1 className="pb-3 text-muted-foreground">{metric}</h1>

      <ChartContainer config={chartConfig} className="aspect-auto h-80 w-full">
        <BarChart accessibilityLayer data={chartData} layout="vertical">
          <XAxis type="number" hide />
          <YAxis
            dataKey="name"
            type="category"
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            width={100}
            interval={0}
            tick={{ fill: "var(--muted-foreground)" }}
          />
          <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
          <Bar
            dataKey="count"
            fill="var(--color-count)"
            radius={6}
            barSize={20}
          >
            <LabelList
              dataKey="count"
              position="right"
              offset={8}
              className="fill-foreground"
              fontSize={12}
            />
          </Bar>
        </BarChart>
      </ChartContainer>
    </div>
  )
}
export default function Page() {
  const user = "Brian"
  const { data: fragrances = [] } = useFragrances()
  const { data: allAccords = [] } = useAccords()
  const triedFragrances = fragrances.filter((fragrance) =>
    fragrance.reviews?.some((review) => review.user === user)
  )

  const likedFragrances = fragrances.filter((fragrance) =>
    fragrance.reviews?.some((review) => review.user === user && review.liked)
  )

  const likedAccords = likedFragrances.flatMap(
    (likedFragrance) => likedFragrance.accords
  )

  const likedAccordsUnique = [
    ...new Set(likedAccords.map((accord) => accord.name)),
  ]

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

  console.log(accordsChartData)

  return (
    <div className="flex w-full flex-col gap-8 px-4 pt-6 md:px-6">
      <div className="space-y-1">
        <h1 className="text-xl">Taste Insights</h1>
        <p className="text-muted-foreground">
          Explore your fragrance statistics, preferences and personal insights.
        </p>
      </div>
      <div className="flex-1">
        <h1 className="pb-5 text-lg">Engagement</h1>
        <div className="flex gap-4">
          <StatisticCard metric="tried" value={triedFragrances.length} />
          <StatisticCard metric="liked" value={likedFragrances.length} />
        </div>
      </div>
      <div className="flex-1">
        <h1 className="pb-5 text-lg">Preferences</h1>
        <div className="flex flex-col gap-4 md:flex-row lg:flex-row">
          <StatisticChartCard
            metric="Liked Accords"
            chartData={categoryChartData}
          />
          <StatisticChartCard metric="Accords" chartData={categoryChartData} />
        </div>
      </div>
    </div>
  )
}

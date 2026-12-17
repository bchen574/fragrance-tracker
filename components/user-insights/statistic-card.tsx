import { CircleCheckIcon, Heart } from "lucide-react"

export function StatisticCard({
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

        <div className="*: rounded-md bg-primary/15 p-2 *:text-primary">
          {iconDisplay}
        </div>
      </div>

      <p className="text-3xl font-light">{value}</p>
    </div>
  )
}

import { Card, CardAction, CardContent, CardHeader } from "@/components/ui/card"

import { Drawer, DrawerTrigger } from "@/components/ui/drawer"
import { EditFragranceDrawer } from "./add-edit/edit-fragrance-drawer"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

import { Fragrance } from "@/types/fragrance"

import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

import { SquarePen, Layers, Drama, Heart } from "lucide-react"

import type { Review } from "../types/fragrance"

type FragranceAttributeType = "accord" | "character"

type FragranceAttributeListProps =
  | {
      type: "accord"
      values?: Fragrance["accords"]
    }
  | {
      type: "character"
      values?: Fragrance["characters"]
    }

function FragranceAttributeIcon({ type }: { type: FragranceAttributeType }) {
  const iconStyling = "h-5 shrink-0 p-1 text-muted-foreground"

  if (type === "character") {
    return <Drama className={iconStyling} />
  }

  if (type === "accord") {
    return <Layers className={iconStyling} />
  }
}

function FragranceAttributeList(props: FragranceAttributeListProps) {
  if (!props.values?.length) return null

  return (
    <div className="flex flex-row">
      <FragranceAttributeIcon type={props.type} />
      <div className="flex flex-row flex-wrap gap-x-1 gap-y-1">
        {props.type === "accord"
          ? props.values.map((accord) => (
              <Badge
                key={accord.id}
                variant="secondary"
                className="dark:bg-mauve-700/50"
              >
                {accord.name}
              </Badge>
            ))
          : props.values.map((character) => (
              <Badge
                key={character.id}
                variant="secondary"
                className="dark:bg-mauve-700/50"
              >
                {character.name}
              </Badge>
            ))}
      </div>
    </div>
  )
}

function FragranceReviewList({ reviews = [] }: { reviews?: Review[] }) {
  const visibleReviews = reviews
    .map((review) => ({ ...review, text: review.text?.trim() }))
    .filter((review) => review.liked === true || review.text)

  if (visibleReviews.length === 0) return null

  return (
    <div className="flex flex-row flex-wrap gap-x-5 gap-y-2 px-5 pt-1">
      {visibleReviews.map((review) => (
        <div
          className="flex flex-row items-start gap-2 text-xs md:items-center"
          key={review.user}
        >
          <div className="flex flex-row items-center gap-2 rounded-full bg-secondary px-2 py-1 dark:bg-mauve-700/50">
            <p className="text-xs">{review.user === "Brian" ? "BC" : "CO"}</p>
            {review.liked && (
              <Heart className="h-3 w-3 fill-rose-600 text-rose-600" />
            )}
          </div>

          <p className="min-h-6 pt-1">{review.text && ` ${review.text}`}</p>
        </div>
      ))}
    </div>
  )
}

export function FragranceCard({
  id,
  brand,
  name,
  accords,
  reviews,
  characters,
}: Fragrance) {
  const props = { id, brand, name, accords, reviews, characters }
  return (
    <Drawer swipeDirection="right">
      <div className="flex flex-col gap-3 rounded-lg border border-border bg-card py-3">
        <div className="flex flex-row items-center justify-between gap-1 px-4 *:text-sm">
          <div className="flex flex-row gap-1">
            <h4>{name}</h4>
            <h4>·</h4>
            <h4 className="text-muted-foreground">{brand}</h4>
          </div>
          <EditFragranceDrawer {...props} />
        </div>
        <Separator></Separator>
        <div className="flex flex-col gap-2">
          <div className="flex flex-row flex-wrap gap-x-4 gap-y-2 px-4">
            <FragranceAttributeList type="accord" values={accords} />
            <FragranceAttributeList type="character" values={characters} />
          </div>
          <FragranceReviewList reviews={reviews} />
        </div>
      </div>
    </Drawer>
  )
}

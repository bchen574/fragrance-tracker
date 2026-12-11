import { Card, CardAction, CardContent, CardHeader } from "@/components/ui/card"

import { Drawer, DrawerTrigger } from "@/components/ui/drawer"
import { EditFragranceDrawer } from "./add-edit/edit-fragrance-drawer"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

import { Fragrance } from "@/types/fragrance"

import { Badge } from "@/components/ui/badge"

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
                variant="default"
                className="bg-pink-50 text-gray-700 dark:bg-pink-500/7 dark:text-gray-300"
              >
                {accord.name}{" "}
                <span className="capitalize text-muted-foreground">
                  · {accord.strength}
                </span>
              </Badge>
            ))
          : props.values.map((character) => (
              <Badge
                key={character.id}
                variant="default"
                className="bg-pink-50 text-gray-700 dark:bg-pink-500/7 dark:text-gray-300"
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
    <div className="z-0 flex w-full flex-col gap-1">
      <Separator className="bg-muted-foreground opacity-10" />
      <div className="flex flex-row flex-wrap gap-x-5 gap-y-2 pt-1">
        {visibleReviews.map((review) => (
          <div className="flex flex-row text-xs" key={review.user}>
            <p className="text-muted-foreground">
              <span className="font-medium text-foreground">
                {review.user}
                {review.text && ":"}
              </span>
              {review.text && ` ${review.text}`}
            </p>

            {review.liked && (
              <div className="flex h-4 flex-col justify-center p-0.5">
                <Heart className="fill-rose-600 text-rose-600" />
              </div>
            )}
          </div>
        ))}
      </div>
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
  return (
    <Drawer swipeDirection="right">
      <Card className="w-full gap-1 rounded-sm">
        <CardHeader>
          <div className="flex flex-row flex-wrap gap-x-5 gap-y-4 pb-1">
            <div className="align-center 0 flex flex-row gap-1">
              <h4 className="font-medium">{name}</h4>
              <h4>·</h4>
              <h4 className="text-muted-foreground">{brand}</h4>
            </div>
            <div className="flex flex-row flex-wrap gap-x-4 gap-y-2">
              <FragranceAttributeList type="accord" values={accords} />
              <FragranceAttributeList type="character" values={characters} />
            </div>
          </div>
          <CardAction>
            <EditFragranceDrawer
              id={id}
              name={name}
              brand={brand}
              accords={accords}
              characters={characters}
              reviews={reviews}
            />
          </CardAction>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <FragranceReviewList reviews={reviews} />
        </CardContent>
      </Card>
    </Drawer>
  )
}

import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { useForm, useController } from "react-hook-form"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

import { useRef, useState } from "react"
import { Separator } from "../ui/separator"

import { Button } from "@/components/ui/button"

import { useAccords } from "@/hooks/use-accords"
import type {
  Fragrance,
  FragranceAccord,
  Review,
  ReviewDrafts,
} from "@/types/fragrance"
import { getReviewUpdates } from "@/lib/fragrances"
import { SquarePen, Trash2 } from "lucide-react"

import { useDeleteFragrance } from "@/hooks/use-delete-fragrance"
import { useUpdateFragrance } from "@/hooks/use-update-fragrance"
import { toast } from "sonner"

import { useCharacters } from "@/hooks/use-characters"
import { EditFragranceComments } from "./edit-fragrance-reviews"
import { EditFragranceIdentity } from "./edit-fragrance-identity"
import {
  FragranceAccordStrengths,
  FragranceAccordToggle,
} from "@/components/add-edit/fragrance-accord-picker"
import { GroupedToggleSelect } from "@/components/add-edit/edit-fragrance-toggle"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

type EditFragranceValues = {
  accords: FragranceAccord[]
  characters: number[]
  reviews: ReviewDrafts
}

function getReviewDraft(
  reviews: Review[] | undefined,
  user: keyof ReviewDrafts
) {
  const review = reviews?.find((entry) => entry.user === user)
  return { text: review?.text ?? "", liked: review?.liked === true }
}

export function EditFragranceDrawer({
  id,
  name,
  brand,
  accords,
  characters,
  reviews,
}: {
  id: number
  name: string
  brand: string
  accords: Fragrance["accords"]
  characters: Fragrance["characters"]
  reviews: Fragrance["reviews"]
}) {
  // Fetches all accords.
  const { data: allAccords = [] } = useAccords()
  const { data: allCharacters = [] } = useCharacters()

  // Write a mutation to update the fragrance's accords.
  const mutation = useUpdateFragrance()
  const deleteMutation = useDeleteFragrance()
  const cancelDeleteRef = useRef<HTMLButtonElement>(null)
  const [deleteOpen, setDeleteOpen] = useState(false)
  const [draftIdentity, setDraftIdentity] = useState<Pick<
    Fragrance,
    "name" | "brand"
  > | null>(null)
  const identity = draftIdentity ?? { name, brand }
  const isBusy = mutation.isPending || deleteMutation.isPending

  // Initialize the form for accords and other details (future).
  // They are passed in from parent prop.
  const savedValues: EditFragranceValues = {
    accords,
    characters: (characters ?? []).map((character) => character.id),
    reviews: {
      Brian: getReviewDraft(reviews, "Brian"),
      Cathy: getReviewDraft(reviews, "Cathy"),
    },
  }
  const form = useForm({ defaultValues: savedValues })

  // State to manage the open/close state of the drawer.
  const [open, setOpen] = useState(false)

  //Function that handles form submission and mutates data.
  function onSubmit(data: EditFragranceValues) {
    if (isBusy || deleteOpen) return

    mutation.mutate(
      {
        fragranceId: id,
        identity:
          identity.name !== name || identity.brand !== brand
            ? identity
            : undefined,
        accords: data.accords,
        characterIds: data.characters,
        reviews: getReviewUpdates(data.reviews, reviews),
      },
      {
        onSuccess: () => {
          form.reset(data)
          setDraftIdentity(null)
          toast.success("Fragrance updated.", {
            position: "top-center",
          })
          setOpen(false)
        },
        onError: (error) => {
          toast.error("Failed to update fragrance", {
            description: error.message,
          })
        },
      }
    )
  }

  function confirmDelete() {
    if (isBusy) return

    deleteMutation.mutate(id, {
      onSuccess: () => {
        setDeleteOpen(false)
        setOpen(false)
        toast.success("Fragrance deleted.", { position: "top-center" })
      },
    })
  }

  const { field: accordsField } = useController({
    name: "accords",
    control: form.control,
  })

  const { field: charactersField } = useController({
    name: "characters",
    control: form.control,
  })

  const { field: brianReviewField } = useController({
    name: "reviews.Brian",
    control: form.control,
  })

  const { field: cathyReviewField } = useController({
    name: "reviews.Cathy",
    control: form.control,
  })

  return (
    <Drawer
      swipeDirection="right"
      onOpenChange={(nextOpen, eventDetails) => {
        if (!nextOpen && (isBusy || deleteOpen)) {
          eventDetails.cancel()
          return
        }

        setOpen(nextOpen)
        if (nextOpen) {
          form.reset(savedValues)
        } else {
          form.reset()
          setDraftIdentity(null)
        }
      }}
      open={open}
    >
      <DrawerTrigger
        render={<Button variant="ghost" className="text-gray-500" size="sm" />}
      >
        <SquarePen />
      </DrawerTrigger>

      <DrawerContent className="max-h-dvh w-full max-w-150">
        <DrawerHeader>
          <div className="flex items-center gap-3 pb-3">
            <DrawerTitle className="min-w-0 wrap-anywhere">
              {identity.name} ·{" "}
              <span className="text-muted-foreground">{identity.brand}</span>
            </DrawerTitle>
            <EditFragranceIdentity
              identity={identity}
              disabled={isBusy}
              onApply={setDraftIdentity}
            />

            <Dialog
              open={deleteOpen}
              onOpenChange={(nextOpen, eventDetails) => {
                if (!nextOpen && deleteMutation.isPending) {
                  eventDetails.cancel()
                  return
                }

                if (nextOpen) deleteMutation.reset()
                setDeleteOpen(nextOpen)
              }}
            >
              <DialogTrigger
                aria-label="Delete fragrance"
                disabled={isBusy}
                render={
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    className="ml-auto text-muted-foreground"
                  />
                }
              >
                <Trash2 aria-hidden="true" />
              </DialogTrigger>
              <DialogContent
                initialFocus={cancelDeleteRef}
                showCloseButton={false}
              >
                <DialogHeader>
                  <DialogTitle>
                    Are you sure you want to delete this fragrance?
                  </DialogTitle>
                  <DialogDescription>
                    {name} by {brand} will be deleted along with its saved
                    accord and character selections and reviews.
                  </DialogDescription>
                </DialogHeader>
                {deleteMutation.error && (
                  <p role="alert" className="text-destructive">
                    {deleteMutation.error.message}
                  </p>
                )}
                <DialogFooter>
                  <DialogClose
                    ref={cancelDeleteRef}
                    disabled={deleteMutation.isPending}
                    render={<Button type="button" variant="outline" />}
                  >
                    Cancel
                  </DialogClose>
                  <Button
                    type="button"
                    variant="destructive"
                    disabled={isBusy}
                    onClick={confirmDelete}
                  >
                    {deleteMutation.isPending
                      ? "Deleting…"
                      : "Delete fragrance"}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
          <Separator />
        </DrawerHeader>

        <div className="flex min-h-0 flex-1 flex-col p-4">
          <Tabs defaultValue="accords" className="min-h-0 flex-1">
            <TabsList variant="line" className="">
              <TabsTrigger value="accords">Accords</TabsTrigger>
              <TabsTrigger value="strengths">Strengths</TabsTrigger>
              <TabsTrigger value="characters">Characters</TabsTrigger>
              <TabsTrigger value="comments">Comments</TabsTrigger>
            </TabsList>
            <TabsContent value="accords" className="min-h-0 overflow-y-auto">
              <FragranceAccordToggle
                options={allAccords}
                value={accordsField.value}
                onChange={accordsField.onChange}
                disabled={isBusy}
              />
            </TabsContent>
            <TabsContent value="characters" className="min-h-0 overflow-y-auto">
              <GroupedToggleSelect
                toggleOptions={allCharacters}
                {...charactersField}
              />
            </TabsContent>
            <TabsContent value="comments" className="min-h-0 overflow-y-auto">
              <EditFragranceComments
                user="Brian"
                disabled={isBusy}
                {...brianReviewField}
              />
              <EditFragranceComments
                user="Cathy"
                disabled={isBusy}
                {...cathyReviewField}
              />
            </TabsContent>
            <TabsContent value="strengths" className="min-h-0 overflow-y-auto">
              <FragranceAccordStrengths
                value={accordsField.value}
                onChange={accordsField.onChange}
                disabled={isBusy}
              />
            </TabsContent>
          </Tabs>
        </div>

        <DrawerFooter>
          <div className="flex flex-row gap-2">
            <DrawerClose
              disabled={isBusy}
              render={<Button className="flex-1" variant="outline" size="lg" />}
            >
              Cancel
            </DrawerClose>

            <Button
              type="button"
              variant="default"
              className="flex-1"
              size="lg"
              disabled={isBusy || deleteOpen}
              onClick={form.handleSubmit(onSubmit)}
            >
              Save Changes
            </Button>
          </div>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  )
}

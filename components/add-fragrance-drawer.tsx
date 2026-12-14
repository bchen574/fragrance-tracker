"use client"

import { useId, useState } from "react"
import { Plus } from "lucide-react"
import { useController, useForm } from "react-hook-form"
import { toast } from "sonner"

import { GroupedToggleSelect } from "@/components/add-edit/edit-fragrance-toggle"
import { FragranceAccordPicker } from "@/components/add-edit/fragrance-accord-picker"
import { EditFragranceComments } from "@/components/edit-fragrance-reviews"
import { Button } from "@/components/ui/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useAccords } from "@/hooks/supabase/use-accords"
import { useCharacters } from "@/hooks/supabase/use-characters"
import { useCreateFragrance } from "@/hooks/supabase/use-create-fragrance"
import {
  PartialFragranceSaveError,
  type CreateFragranceInput,
} from "@/lib/supabase/create-fragrance"

const detailFields = [
  { name: "name", label: "Name" },
  { name: "brand", label: "Brand" },
] as const

export function AddFragranceDrawer() {
  const formId = useId()
  const [open, setOpen] = useState(false)
  const [partialSave, setPartialSave] =
    useState<PartialFragranceSaveError | null>(null)
  const { data: accords = [] } = useAccords()
  const { data: characters = [] } = useCharacters()
  const mutation = useCreateFragrance()
  const form = useForm<CreateFragranceInput>({
    defaultValues: {
      name: "",
      brand: "",
      accords: [],
      characterIds: [],
      reviews: {
        Brian: { text: "", liked: false },
        Cathy: { text: "", liked: false },
      },
    },
  })
  const { errors, isSubmitting } = form.formState

  const { field: accordsField } = useController({
    name: "accords",
    control: form.control,
  })
  const { field: charactersField } = useController({
    name: "characterIds",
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

  async function onSubmit(data: CreateFragranceInput) {
    try {
      await mutation.mutateAsync({ data, partialSave })
    } catch (error) {
      if (error instanceof PartialFragranceSaveError) {
        setPartialSave(error)
        toast.error("Fragrance added, but some details could not be saved", {
          description: error.message,
        })
        return
      }

      toast.error("Failed to add fragrance", {
        description: error instanceof Error ? error.message : undefined,
      })
      return
    }

    setOpen(false)
    setPartialSave(null)
    form.reset()
    toast.success("Fragrance added.", { position: "top-center" })
  }

  return (
    <Drawer
      swipeDirection="right"
      open={open}
      onOpenChange={(nextOpen, eventDetails) => {
        if (!nextOpen && isSubmitting) {
          eventDetails.cancel()
          return
        }

        setOpen(nextOpen)
        if (!nextOpen) {
          setPartialSave(null)
          form.reset()
        }
      }}
    >
      <DrawerTrigger render={<Button size="sm" />}>
        <Plus />
        Add fragrance
      </DrawerTrigger>

      <DrawerContent className="w-full max-w-150">
        <DrawerHeader>
          <DrawerTitle className="pb-3">Add fragrance</DrawerTitle>
          <Separator />
        </DrawerHeader>

        <form
          className="flex min-h-0 flex-1 flex-col"
          noValidate
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <fieldset
            className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-4"
            disabled={isSubmitting || partialSave !== null}
          >
            {detailFields.map(({ name, label }) => {
              const inputId = `${formId}-${name}`
              const error = errors[name]

              return (
                <Field
                  key={name}
                  data-invalid={Boolean(error)}
                  className="gap-2"
                >
                  <FieldLabel htmlFor={inputId}>{label}</FieldLabel>
                  <Input
                    id={inputId}
                    required
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? `${inputId}-error` : undefined}
                    {...form.register(name, {
                      validate: (value) =>
                        value.trim().length > 0 || `${label} is required.`,
                    })}
                  />
                  {error && (
                    <FieldError id={`${inputId}-error`}>
                      {error.message}
                    </FieldError>
                  )}
                </Field>
              )
            })}

            <Tabs defaultValue="accords">
              <TabsList variant="line">
                <TabsTrigger value="accords">Accords</TabsTrigger>
                <TabsTrigger value="characters">Characters</TabsTrigger>
                <TabsTrigger value="comments">Comments</TabsTrigger>
              </TabsList>
              <TabsContent value="accords">
                <FragranceAccordPicker
                  options={accords}
                  value={accordsField.value}
                  onChange={accordsField.onChange}
                  disabled={isSubmitting || partialSave !== null}
                />
              </TabsContent>
              <TabsContent value="characters">
                <GroupedToggleSelect
                  toggleOptions={characters}
                  {...charactersField}
                />
              </TabsContent>
              <TabsContent value="comments">
                <EditFragranceComments
                  user="Brian"
                  disabled={isSubmitting || partialSave !== null}
                  {...brianReviewField}
                />
                <EditFragranceComments
                  user="Cathy"
                  disabled={isSubmitting || partialSave !== null}
                  {...cathyReviewField}
                />
              </TabsContent>
            </Tabs>
          </fieldset>

          <DrawerFooter className="flex-row">
            <DrawerClose
              disabled={isSubmitting}
              render={
                <Button
                  type="button"
                  className="flex-1"
                  variant="secondary"
                  size="lg"
                />
              }
            >
              Cancel
            </DrawerClose>
            <Button
              type="submit"
              className="flex-1"
              size="lg"
              disabled={isSubmitting}
            >
              {isSubmitting
                ? "Saving…"
                : partialSave
                  ? "Retry saving details"
                  : "Add fragrance"}
            </Button>
          </DrawerFooter>
        </form>
      </DrawerContent>
    </Drawer>
  )
}

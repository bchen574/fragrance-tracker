import { useId, useState } from "react"
import { useForm } from "react-hook-form"
import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"
import type { Fragrance } from "@/types/fragrance"
import { Pencil } from "lucide-react"

type FragranceIdentity = Pick<Fragrance, "name" | "brand">

const identityFields = [
  { name: "name", label: "Name" },
  { name: "brand", label: "Brand" },
] as const

export function EditFragranceIdentity({
  identity,
  disabled,
  onApply,
}: {
  identity: FragranceIdentity
  disabled: boolean
  onApply: (identity: FragranceIdentity) => void
}) {
  const formId = useId()
  const [open, setOpen] = useState(false)
  const form = useForm({ defaultValues: identity })
  const { errors } = form.formState

  function applyIdentity({ name, brand }: FragranceIdentity) {
    onApply({ name: name.trim(), brand: brand.trim() })
    setOpen(false)
  }

  return (
    <Popover
      open={open}
      onOpenChange={(nextOpen) => {
        if (nextOpen) form.reset(identity)
        setOpen(nextOpen)
      }}
    >
      <PopoverTrigger
        disabled={disabled}
        render={<Button type="button" variant="ghost" size="sm" />}
      >
        <Pencil className="text-muted-foreground" />
      </PopoverTrigger>
      <PopoverContent className="max-w-[calc(100vw-2rem)]">
        <PopoverTitle>Edit fragrance details</PopoverTitle>
        <form
          className="flex flex-col gap-3"
          noValidate
          onSubmit={form.handleSubmit(applyIdentity)}
        >
          {identityFields.map(({ name, label }) => {
            const inputId = `${formId}-${name}`
            const error = errors[name]
            return (
              <Field key={name} className="gap-1">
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
          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit">Apply</Button>
          </div>
        </form>
      </PopoverContent>
    </Popover>
  )
}

import { useId } from "react"
import { Checkbox } from "@/components/ui/checkbox"
import { Field, FieldContent, FieldLabel } from "@/components/ui/field"
import { Textarea } from "@/components/ui/textarea"
import type { ReviewDraft, ReviewDrafts } from "@/types/fragrance"

export function EditFragranceComments({
  user,
  value,
  onChange,
  disabled,
}: {
  user: keyof ReviewDrafts
  value: ReviewDraft
  onChange: (value: ReviewDraft) => void
  disabled?: boolean
}) {
  const fieldId = useId()
  const commentId = `${fieldId}-comment`
  const likeId = `${fieldId}-like`

  return (
    <Field className="gap-2 pt-2">
      <FieldLabel htmlFor={commentId} className="text-xs text-muted-foreground">
        {user}&apos;s Review
      </FieldLabel>
      <FieldContent>
        <Textarea
          id={commentId}
          className="h-30"
          placeholder="Enter your thoughts here..."
          value={value.text}
          disabled={disabled}
          onChange={(event) => onChange({ ...value, text: event.target.value })}
        />
        <span className="h-2"></span>
        <Field orientation="horizontal" className="items-center gap-2">
          <Checkbox
            id={likeId}
            checked={value.liked}
            disabled={disabled}
            onCheckedChange={(liked) => onChange({ ...value, liked })}
          />
          <FieldLabel
            htmlFor={likeId}
            className="text-xs text-muted-foreground"
          >
            Liked by {user}
          </FieldLabel>
        </Field>
        <span className="h-4"></span>
      </FieldContent>
    </Field>
  )
}

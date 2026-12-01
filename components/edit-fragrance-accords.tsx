import { Check } from "lucide-react"

import type { Accord } from "@/types/accord"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

export function EditFragranceAccords({
  title,
  accords,
  value,
  onChange,
}: {
  title: string
  accords: Accord[]
  value: number[]
  onChange: (value: number[]) => void
}) {
  const accordsGrouped = Object.groupBy(accords, (accord) => accord.category)

  return (
    <div>
      <h1 className="text-md pb-2 font-medium">{title}</h1>

      <div className="flex flex-col">
        <ToggleGroup
          multiple
          variant="outline"
          size="sm"
          value={value.map(String)}
          onValueChange={(values) => onChange(values.map(Number))}
          className="flex w-full flex-col items-start"
        >
          {Object.entries(accordsGrouped).map(([accordGroup, accords]) => (
            <div key={accordGroup} className="py-2">
              <h2 className="mb-2 text-xs font-medium text-muted-foreground">
                {accordGroup}
              </h2>
              <div className="flex flex-row flex-wrap gap-2">
                {accords?.map((accord) => (
                  <ToggleGroupItem
                    key={accord.id}
                    variant="outline"
                    size="sm"
                    className="group rounded-full data-pressed:bg-foreground data-pressed:text-background"
                    value={String(accord.id)}
                  >
                    {accord.name}
                    <Check className="hidden text-background group-aria-pressed:block" />
                  </ToggleGroupItem>
                ))}
              </div>
            </div>
          ))}
        </ToggleGroup>
      </div>
    </div>
  )
}

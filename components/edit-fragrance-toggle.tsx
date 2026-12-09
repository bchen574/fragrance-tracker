import { Check } from "lucide-react"

import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

type ToggleOption = {
  id: number
  name: string
  category: string
}

export function GroupedToggleSelect({
  toggleOptions,
  value,
  onChange,
}: {
  toggleOptions: ToggleOption[]
  value: number[]
  onChange: (value: number[]) => void
}) {
  const groupedOptions = Object.groupBy(
    toggleOptions,
    (option) => option.category
  )
  return (
    <div className="">
      <div className="flex flex-col">
        <ToggleGroup
          multiple
          variant="outline"
          size="sm"
          value={value.map(String)}
          onValueChange={(values) => onChange(values.map(Number))}
          className="flex w-full flex-col items-start"
        >
          {Object.entries(groupedOptions).map(([group, options]) => (
            <div key={group} className="py-2">
              <h2 className="mb-2 text-xs font-medium text-muted-foreground">
                {group}
              </h2>
              <div className="flex flex-row flex-wrap gap-2">
                {options?.map((option) => (
                  <ToggleGroupItem
                    key={option.id}
                    variant="outline"
                    size="sm"
                    className="group rounded-full data-pressed:bg-foreground data-pressed:text-background"
                    value={String(option.id)}
                  >
                    {option.name}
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

import {
  accordStrengths,
  defaultAccordStrength,
  type Accord,
  type AccordSelection,
} from "@/types/accord"
import { GroupedToggleSelect } from "./edit-fragrance-toggle"

export function FragranceAccordPicker({
  options,
  value,
  onChange,
  disabled,
}: {
  options: Accord[]
  value: AccordSelection[]
  onChange: (value: AccordSelection[]) => void
  disabled: boolean
}) {
  const selections = new Map(value.map((accord) => [accord.id, accord]))

  function changeSelection(accordIds: number[]) {
    onChange(
      accordIds.map(
        (id) =>
          selections.get(id) ?? {
            id,
            strength: defaultAccordStrength,
          }
      )
    )
  }

  function changeStrength(accordId: number, nextStrength: string) {
    const strength = accordStrengths.find((option) => option === nextStrength)
    if (!strength) return

    onChange(
      value.map((accord) =>
        accord.id === accordId ? { ...accord, strength } : accord
      )
    )
  }

  return (
    <fieldset disabled={disabled} className="min-w-0">
      <GroupedToggleSelect
        toggleOptions={options}
        value={value.map((accord) => accord.id)}
        onChange={changeSelection}
      />
      {options.map(({ id, name }) => {
        const selection = selections.get(id)
        if (!selection) return null

        return (
          <label
            key={id}
            className="flex items-center justify-between gap-2 py-1 text-sm"
          >
            <span>{name} strength</span>
            <select
              className="rounded-md border border-input bg-background px-2 py-1 capitalize"
              value={selection.strength}
              onChange={(event) => changeStrength(id, event.target.value)}
            >
              {accordStrengths.map((strength) => (
                <option key={strength} value={strength}>
                  {strength[0].toUpperCase() + strength.slice(1)}
                </option>
              ))}
            </select>
          </label>
        )
      })}
    </fieldset>
  )
}

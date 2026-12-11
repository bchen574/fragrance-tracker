import {
  accordStrengths,
  defaultAccordStrength,
  type Accord,
  type AccordStrength,
} from "@/types/accord"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox"
import type { FragranceAccord } from "@/types/fragrance"
import { GroupedToggleSelect } from "./edit-fragrance-toggle"

type AccordFieldProps = {
  value: FragranceAccord[]
  onChange: (value: FragranceAccord[]) => void
  disabled: boolean
}

type AccordPickerProps = AccordFieldProps & { options: Accord[] }

function formatStrength(strength: AccordStrength) {
  return strength[0].toUpperCase() + strength.slice(1)
}

export function FragranceAccordPicker({
  options,
  ...field
}: AccordPickerProps) {
  return (
    <>
      <FragranceAccordToggle options={options} {...field} />
      <FragranceAccordStrengths {...field} />
    </>
  )
}

export function FragranceAccordToggle({
  options,
  value,
  onChange,
  disabled,
}: AccordPickerProps) {
  function changeSelection(accordIds: number[]) {
    const selections = new Map(value.map((accord) => [accord.id, accord]))
    const names = new Map(options.map(({ id, name }) => [id, name]))

    onChange(
      accordIds.flatMap((id) => {
        const selection = selections.get(id)
        if (selection) return [selection]

        const name = names.get(id)
        return name === undefined
          ? []
          : [{ id, name, strength: defaultAccordStrength }]
      })
    )
  }

  return (
    <fieldset disabled={disabled} className="min-w-0">
      <GroupedToggleSelect
        toggleOptions={options}
        value={value.map(({ id }) => id)}
        onChange={changeSelection}
      />
    </fieldset>
  )
}

export function FragranceAccordStrengths({
  value,
  onChange,
  disabled,
}: AccordFieldProps) {
  const selectedAccords = [...value].sort((left, right) => {
    const strengthOrder =
      accordStrengths.indexOf(right.strength) -
      accordStrengths.indexOf(left.strength)
    return strengthOrder || left.name.localeCompare(right.name)
  })

  function changeStrength(accordId: number, strength: AccordStrength | null) {
    if (!strength) return

    onChange(
      value.map((accord) =>
        accord.id === accordId ? { ...accord, strength } : accord
      )
    )
  }

  return (
    <fieldset disabled={disabled} className="min-w-0">
      <div className="flex flex-col gap-2">
        {selectedAccords.map(({ id, name, strength }) => (
          <div
            key={id}
            className="flex items-center justify-between gap-4 py-1 text-sm"
          >
            <span>{name}</span>
            <Combobox
              items={accordStrengths}
              value={strength}
              disabled={disabled}
              itemToStringLabel={formatStrength}
              onValueChange={(strength) => changeStrength(id, strength)}
            >
              <ComboboxInput
                aria-label={`${name} strength`}
                className="w-32"
                disabled={disabled}
              />
              <ComboboxContent>
                <ComboboxEmpty>No matching strength.</ComboboxEmpty>
                <ComboboxList>
                  {(strength: AccordStrength) => (
                    <ComboboxItem key={strength} value={strength}>
                      {formatStrength(strength)}
                    </ComboboxItem>
                  )}
                </ComboboxList>
              </ComboboxContent>
            </Combobox>
          </div>
        ))}
      </div>
    </fieldset>
  )
}

"use client"

import {
  Autocomplete,
  AutocompleteCollection,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteGroup,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteLabel,
  AutocompleteList,
} from "@/registry/default/ui/autocomplete"

const groups = [
  { label: "Fruits", items: ["Apple", "Banana", "Cherry", "Mango"] },
  { label: "Vegetables", items: ["Carrot", "Leek", "Onion", "Spinach"] },
  { label: "Grains", items: ["Barley", "Oats", "Rice", "Wheat"] },
]

export default function AutocompleteGroups() {
  return (
    <Autocomplete items={groups}>
      <AutocompleteInput
        placeholder="Search produce"
        aria-label="Search produce"
        className="w-64"
      />
      <AutocompleteContent>
        <AutocompleteEmpty>Nothing found.</AutocompleteEmpty>
        <AutocompleteList>
          {(group: (typeof groups)[number]) => (
            <AutocompleteGroup key={group.label} items={group.items}>
              <AutocompleteLabel>{group.label}</AutocompleteLabel>
              <AutocompleteCollection>
                {(item: string) => (
                  <AutocompleteItem key={item} value={item}>
                    {item}
                  </AutocompleteItem>
                )}
              </AutocompleteCollection>
            </AutocompleteGroup>
          )}
        </AutocompleteList>
      </AutocompleteContent>
    </Autocomplete>
  )
}

"use client"

import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
} from "@/registry/default/ui/autocomplete"

const cities = [
  "Amsterdam",
  "Athens",
  "Barcelona",
  "Berlin",
  "Brussels",
  "Budapest",
  "Copenhagen",
  "Dublin",
  "Lisbon",
  "London",
  "Madrid",
  "Paris",
  "Prague",
  "Rome",
  "Vienna",
]

export default function AutocompleteInline() {
  return (
    <Autocomplete items={cities} mode="both">
      <AutocompleteInput
        placeholder="Destination"
        aria-label="Destination"
        className="w-64"
      />
      <AutocompleteContent>
        <AutocompleteList>
          {(city: string) => (
            <AutocompleteItem key={city} value={city}>
              {city}
            </AutocompleteItem>
          )}
        </AutocompleteList>
      </AutocompleteContent>
    </Autocomplete>
  )
}

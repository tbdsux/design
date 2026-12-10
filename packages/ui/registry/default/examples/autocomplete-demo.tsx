"use client"

import { IconPlaceholder } from "@/components/icon-placeholder"
import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
} from "@/registry/default/ui/autocomplete"
import { InputGroupAddon } from "@/registry/default/ui/input-group"

const tags = [
  "accessibility",
  "bug",
  "design",
  "docs",
  "feature",
  "fix",
  "mobile",
  "performance",
  "security",
  "testing",
]

export default function AutocompleteDemo() {
  return (
    <Autocomplete items={tags}>
      <AutocompleteInput
        placeholder="Search tags"
        aria-label="Search tags"
        showClear
        className="w-64"
      >
        <InputGroupAddon>
          <IconPlaceholder
            lucide="SearchIcon"
            tabler="IconSearch"
            hugeicons="Search01Icon"
            phosphor="MagnifyingGlassIcon"
            remixicon="RiSearchLine"
            aria-hidden="true"
          />
        </InputGroupAddon>
      </AutocompleteInput>
      <AutocompleteContent>
        <AutocompleteEmpty>No tags found.</AutocompleteEmpty>
        <AutocompleteList>
          {(tag: string) => (
            <AutocompleteItem key={tag} value={tag}>
              {tag}
            </AutocompleteItem>
          )}
        </AutocompleteList>
      </AutocompleteContent>
    </Autocomplete>
  )
}

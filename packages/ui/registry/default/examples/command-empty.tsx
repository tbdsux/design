"use client"

import * as React from "react"

import { IconPlaceholder } from "@/components/icon-placeholder"
import {
  Command,
  CommandEmpty,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/registry/default/ui/command"

export default function CommandEmptyExample() {
  const [search, setSearch] = React.useState("pizza")

  return (
    <Command label="Pages" className="max-w-sm rounded-lg border">
      <CommandInput
        placeholder="Search pages..."
        value={search}
        onValueChange={setSearch}
      />
      <CommandList>
        <CommandEmpty className="flex flex-col items-center gap-2 text-muted-foreground">
          <IconPlaceholder
            lucide="SearchXIcon"
            tabler="IconZoomCancel"
            hugeicons="SearchRemoveIcon"
            phosphor="MagnifyingGlassMinusIcon"
            remixicon="RiSearchEyeLine"
            aria-hidden="true"
            className="size-5"
          />
          No pages match &ldquo;{search}&rdquo;.
        </CommandEmpty>
        <CommandItem>Dashboard</CommandItem>
        <CommandItem>Projects</CommandItem>
        <CommandItem>Settings</CommandItem>
      </CommandList>
    </Command>
  )
}

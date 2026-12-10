"use client"

import * as React from "react"

import {
  Command,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/registry/default/ui/command"

const statuses = ["Backlog", "Todo", "In progress", "Done", "Canceled"]

export default function CommandChecked() {
  const [status, setStatus] = React.useState("Todo")

  return (
    <Command label="Change status" className="max-w-sm rounded-lg border">
      <CommandInput placeholder="Change status..." />
      <CommandList>
        <CommandGroup heading="Status">
          {statuses.map((item) => (
            <CommandItem
              key={item}
              data-checked={item === status}
              onSelect={() => setStatus(item)}
            >
              {item}
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </Command>
  )
}

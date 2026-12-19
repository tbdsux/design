"use client"

import * as React from "react"

import {
  Listbox,
  ListboxItem,
  ListboxLabel,
  ListboxList,
} from "@/registry/default/ui/listbox"

const labels = [
  { label: "Bug", value: "bug" },
  { label: "Design", value: "design" },
  { label: "Docs", value: "docs" },
  { label: "Performance", value: "performance" },
  { label: "Question", value: "question" },
]

export default function ListboxMultiple() {
  const [value, setValue] = React.useState(["bug", "performance"])

  return (
    <Listbox multiple value={value} onValueChange={setValue}>
      <div className="flex w-56 flex-col gap-2">
        <ListboxLabel>Labels</ListboxLabel>
        <ListboxList>
          {labels.map((label) => (
            <ListboxItem key={label.value} value={label.value}>
              {label.label}
            </ListboxItem>
          ))}
        </ListboxList>
        <p className="text-sm text-muted-foreground">
          {value.length} selected
        </p>
      </div>
    </Listbox>
  )
}

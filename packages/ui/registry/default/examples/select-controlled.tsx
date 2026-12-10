"use client"

import * as React from "react"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/default/ui/select"

const fruits = [
  { label: "Apple", value: "apple" },
  { label: "Banana", value: "banana" },
  { label: "Blueberry", value: "blueberry" },
  { label: "Grapes", value: "grapes" },
]

export default function SelectControlled() {
  const [value, setValue] = React.useState<string | null>("banana")

  return (
    <div className="flex flex-col gap-3">
      <Select items={fruits} value={value} onValueChange={setValue}>
        <SelectTrigger className="w-48" aria-label="Fruit">
          <SelectValue placeholder="Select a fruit" />
        </SelectTrigger>
        <SelectContent>
          {fruits.map((fruit) => (
            <SelectItem key={fruit.value} value={fruit.value}>
              {fruit.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <p className="text-sm text-muted-foreground">
        Value: <code className="font-mono">{value ?? "null"}</code>
      </p>
    </div>
  )
}

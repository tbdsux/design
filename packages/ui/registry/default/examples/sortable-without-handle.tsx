"use client"

import * as React from "react"

import { Sortable, SortableItem } from "@/registry/default/ui/sortable"

export default function SortableWithoutHandle() {
  const [colors, setColors] = React.useState([
    { id: "red", name: "Red", swatch: "bg-red-500" },
    { id: "amber", name: "Amber", swatch: "bg-amber-500" },
    { id: "emerald", name: "Emerald", swatch: "bg-emerald-500" },
    { id: "sky", name: "Sky", swatch: "bg-sky-500" },
  ])

  return (
    <Sortable value={colors} onValueChange={setColors}>
      <ul aria-label="Color order" className="flex flex-wrap gap-2">
        {colors.map((color, index) => (
          <SortableItem
            key={color.id}
            id={color.id}
            index={index}
            label={color.name}
            className="cursor-grab outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:cursor-grabbing"
          >
            <span className={`size-3 rounded-full ${color.swatch}`} />
            {color.name}
          </SortableItem>
        ))}
      </ul>
    </Sortable>
  )
}

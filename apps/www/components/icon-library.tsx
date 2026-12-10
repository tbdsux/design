"use client"

import type { ReactNode } from "react"
import { iconLibraries } from "@shadcn/registry/internal/icons/libraries"

import { setIconLibrary, useIconLibrary } from "@/components/icon-placeholder"
import { cn } from "@/lib/utils"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/default/ui/select"

const items = Object.values(iconLibraries).map(({ name, title }) => ({
  value: name,
  label: title,
}))

export function IconLibraryPicker({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-col gap-1.5 px-2", className)}>
      <span className="text-xs font-medium text-muted-foreground">
        Icon library
      </span>
      <Select
        items={items}
        value={useIconLibrary()}
        onValueChange={(value) => value && setIconLibrary(value)}
      >
        <SelectTrigger size="sm" className="w-full" aria-label="Icon library">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {items.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

// Shows the server-rendered variant for the picked library, e.g. its code.
export function IconLibrarySwitch({
  variants,
}: {
  variants: Record<string, ReactNode>
}) {
  return variants[useIconLibrary()]
}

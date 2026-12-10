"use client"

import * as React from "react"

import { Tree, TreeItem } from "@/registry/default/ui/tree-view"

export default function TreeViewControlled() {
  const [value, setValue] = React.useState<string | null>(null)

  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <Tree aria-label="Categories" value={value} onValueChange={setValue}>
        <TreeItem value="Clothing" label="Clothing" defaultOpen>
          <TreeItem value="Clothing / Jackets" label="Jackets" />
          <TreeItem value="Clothing / Shoes" label="Shoes" />
        </TreeItem>
        <TreeItem value="Home" label="Home">
          <TreeItem value="Home / Lighting" label="Lighting" />
          <TreeItem value="Home / Rugs" label="Rugs" />
        </TreeItem>
      </Tree>
      <p className="text-sm text-muted-foreground" aria-live="polite">
        {value ? `Selected: ${value}` : "Nothing selected"}
      </p>
    </div>
  )
}

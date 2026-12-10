"use client"

import * as React from "react"

import {
  InstallSnippet,
  type PackageManager,
} from "@/registry/default/ui/install-snippet"

export default function InstallSnippetSynced() {
  const [packageManager, setPackageManager] =
    React.useState<PackageManager>("pnpm")

  return (
    <div className="flex w-full max-w-md flex-col gap-3 text-sm">
      <p>1. Install the SDK:</p>
      <InstallSnippet
        packages="ai @ai-sdk/react"
        packageManager={packageManager}
        onPackageManagerChange={setPackageManager}
      />
      <p>2. Add the chat components:</p>
      <InstallSnippet
        command="run"
        packages="shadcn@latest add @tbdh-design/message @tbdh-design/prompt-input"
        packageManager={packageManager}
        onPackageManagerChange={setPackageManager}
      />
    </div>
  )
}

"use client"

import { IconPlaceholder } from "@/components/icon-placeholder"
import { useCopyToClipboard } from "@/registry/default/hooks/use-copy-to-clipboard"
import { Button } from "@/registry/default/ui/button"

export default function UseCopyToClipboardDemo() {
  const { copied, copy } = useCopyToClipboard()

  return (
    <div className="flex items-center gap-3">
      <code className="rounded-md bg-muted px-2 py-1 font-mono text-sm">
        npm install @base-ui/react
      </code>
      <Button
        variant="outline"
        size="sm"
        onClick={() => copy("npm install @base-ui/react")}
      >
        {copied ? (
          <IconPlaceholder
            lucide="CheckIcon"
            tabler="IconCheck"
            hugeicons="Tick02Icon"
            phosphor="CheckIcon"
            remixicon="RiCheckLine"
            aria-hidden="true"
          />
        ) : (
          <IconPlaceholder
            lucide="CopyIcon"
            tabler="IconCopy"
            hugeicons="Copy01Icon"
            phosphor="CopyIcon"
            remixicon="RiFileCopyLine"
            aria-hidden="true"
          />
        )}
        {copied ? "Copied" : "Copy"}
      </Button>
      <span aria-live="polite" className="sr-only">
        {copied ? "Copied to clipboard" : ""}
      </span>
    </div>
  )
}

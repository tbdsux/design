"use client"

import { CheckIcon, CopyIcon } from "lucide-react"

import { useCopyToClipboard } from "@/registry/default/hooks/use-copy-to-clipboard"
import { Button } from "@/registry/default/ui/button"

// With a `label`, it's a text button; without, an icon button for code blocks.
export function CopyButton({
  value,
  label,
  className,
}: {
  value: string
  label?: string
  className?: string
}) {
  const { copied, copy } = useCopyToClipboard()

  return (
    <Button
      variant={label ? "outline" : "ghost"}
      size={label ? "sm" : "icon-sm"}
      className={className}
      aria-label={label ? undefined : copied ? "Copied" : "Copy code"}
      onClick={() => copy(value)}
    >
      {copied ? <CheckIcon /> : <CopyIcon />}
      {label && (copied ? "Copied" : label)}
    </Button>
  )
}

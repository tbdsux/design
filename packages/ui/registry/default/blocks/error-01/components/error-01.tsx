"use client"

import { IconPlaceholder } from "@/components/icon-placeholder"
import { useCopyToClipboard } from "@/registry/default/hooks/use-copy-to-clipboard"
import { Button, buttonVariants } from "@/registry/default/ui/button"

// Log the same ID with the error on your server, so support can find it.
const errorId = "err_7f3a9c2e41b8"

export function Error01() {
  const { copied, copy } = useCopyToClipboard()

  return (
    <div className="flex w-full flex-col items-center gap-8">
      <div className="flex max-w-md flex-col items-center gap-3 text-center">
        <p className="font-heading text-6xl font-semibold tracking-tight text-muted-foreground">
          500
        </p>
        <h2 className="font-heading text-2xl font-semibold tracking-tight">
          Something went wrong
        </h2>
        <p className="text-muted-foreground">
          We hit an error on our side, and it&apos;s not something you did. Try
          again in a moment.
        </p>
      </div>
      <div className="flex gap-2">
        {/* Retry the failed request here, e.g. reset() in a Next.js error.tsx. */}
        <Button>Try again</Button>
        <a href="#" className={buttonVariants({ variant: "outline" })}>
          Check status
          <IconPlaceholder
            lucide="ExternalLinkIcon"
            tabler="IconExternalLink"
            hugeicons="LinkSquare02Icon"
            phosphor="ArrowSquareOutIcon"
            remixicon="RiExternalLinkLine"
            aria-hidden="true"
            data-icon="inline-end"
          />
        </a>
      </div>
      <div className="flex flex-col items-center gap-1 text-center text-sm text-muted-foreground">
        <p>If it keeps happening, contact support with this ID:</p>
        <div className="flex items-center gap-1">
          <code className="font-mono text-foreground">{errorId}</code>
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label={copied ? "Copied" : "Copy error ID"}
            onClick={() => copy(errorId)}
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
          </Button>
        </div>
      </div>
    </div>
  )
}

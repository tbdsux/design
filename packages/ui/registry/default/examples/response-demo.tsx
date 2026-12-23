"use client"

import * as React from "react"

import { IconPlaceholder } from "@/components/icon-placeholder"
import { Button } from "@/registry/default/ui/button"
import { Response } from "@/registry/default/ui/response"

const reply = `Your build fails because \`NEXT_PUBLIC_API_URL\` isn't set in **production**.

### What to change

1. Add the variable to the production environment.
2. Read it once, so a missing value fails early:

\`\`\`ts
const url = process.env.NEXT_PUBLIC_API_URL
if (!url) throw new Error("NEXT_PUBLIC_API_URL is not set")
\`\`\`

| Environment | Set | Last build |
| --- | --- | --- |
| Preview | Yes | Passed |
| Production | No | Failed |

Next.js reads it at build time, so [redeploy](https://nextjs.org/docs/app/guides/environment-variables) after you add it.`

export default function ResponseDemo() {
  const [length, setLength] = React.useState(reply.length)
  const streaming = length < reply.length

  // Stands in for a model sending its reply a few characters at a time.
  React.useEffect(() => {
    if (!streaming) return
    const timer = setTimeout(() => setLength(length + 4), 16)
    return () => clearTimeout(timer)
  }, [length, streaming])

  return (
    <div className="flex w-full max-w-lg flex-col gap-4">
      <Response isAnimating={streaming}>{reply.slice(0, length)}</Response>
      <Button
        variant="outline"
        size="sm"
        className="self-start"
        disabled={streaming}
        onClick={() => setLength(0)}
      >
        <IconPlaceholder
          lucide="RotateCcwIcon"
          tabler="IconRotate"
          hugeicons="RotateLeft01Icon"
          phosphor="ArrowCounterClockwiseIcon"
          remixicon="RiResetLeftLine"
          aria-hidden="true"
        />
        Replay
      </Button>
    </div>
  )
}

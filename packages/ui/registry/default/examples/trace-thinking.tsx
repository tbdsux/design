"use client"

import * as React from "react"

import { IconPlaceholder } from "@/components/icon-placeholder"
import { Button } from "@/registry/default/ui/button"
import { ShimmeringText } from "@/registry/default/ui/shimmering-text"
import {
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/registry/default/ui/trace"

export default function TraceThinking() {
  const [run, setRun] = React.useState(0)
  const [thinking, setThinking] = React.useState(true)
  const [open, setOpen] = React.useState(true)

  // Stands in for the model finishing its reasoning after 4 seconds.
  React.useEffect(() => {
    const timer = setTimeout(() => {
      setThinking(false)
      setOpen(false)
    }, 4000)
    return () => clearTimeout(timer)
  }, [run])

  return (
    <div className="flex w-full max-w-sm flex-col items-start gap-4">
      <TraceCollapsible open={open} onOpenChange={setOpen}>
        <TraceCollapsibleTrigger>
          <TraceLine>
            <TraceIcon>
              <IconPlaceholder
                lucide="BrainIcon"
                tabler="IconBrain"
                hugeicons="BrainIcon"
                phosphor="BrainIcon"
                remixicon="RiBrainLine"
                aria-hidden="true"
              />
            </TraceIcon>
            <TraceTitle aria-live="polite">
              {thinking ? (
                <ShimmeringText>Thinking…</ShimmeringText>
              ) : (
                "Thought for 4s"
              )}
            </TraceTitle>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent className="whitespace-pre-wrap">
          The user wants a date range. A calendar in a popover keeps the form
          short, and two inputs would need their own validation.
        </TraceCollapsibleContent>
      </TraceCollapsible>
      <Button
        variant="outline"
        size="sm"
        disabled={thinking}
        onClick={() => {
          setThinking(true)
          setOpen(true)
          setRun(run + 1)
        }}
      >
        Think again
      </Button>
    </div>
  )
}

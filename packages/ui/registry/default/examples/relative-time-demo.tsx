"use client"

import * as React from "react"

import { RelativeTime } from "@/registry/default/ui/relative-time"

const MINUTE = 60_000

const events = [
  { label: "Build started", offset: -12_000 },
  { label: "Ana left a comment", offset: -3 * MINUTE },
  { label: "Invoice paid", offset: -26 * 60 * MINUTE },
  { label: "Trial ends", offset: 2 * 24 * 60 * MINUTE },
]

export default function RelativeTimeDemo() {
  // Fixed when the page opens, so the times count up from there.
  const [openedAt] = React.useState(() => Date.now())

  return (
    <ul className="flex w-full max-w-xs flex-col gap-3 text-sm">
      {events.map((event) => (
        <li key={event.label} className="flex justify-between gap-4">
          {event.label}
          <RelativeTime
            date={openedAt + event.offset}
            className="text-muted-foreground"
          />
        </li>
      ))}
    </ul>
  )
}

"use client"

import * as React from "react"
import { addDays, format } from "date-fns"
import type { DateRange } from "react-day-picker"

import { Calendar } from "@/registry/default/ui/calendar"

export default function CalendarRange() {
  const [range, setRange] = React.useState<DateRange | undefined>({
    from: new Date(),
    to: addDays(new Date(), 4),
  })

  return (
    <div className="flex flex-col items-center gap-3">
      <Calendar
        mode="range"
        selected={range}
        onSelect={setRange}
        className="rounded-lg border"
      />
      <p className="text-sm text-muted-foreground">
        {range?.from
          ? `${format(range.from, "MMM d")} – ${range.to ? format(range.to, "MMM d") : "…"}`
          : "Pick a start date"}
      </p>
    </div>
  )
}

"use client"

import * as React from "react"

import { DateTimePicker } from "@/registry/default/ui/date-picker"
import { Label } from "@/registry/default/ui/label"

export default function DatePickerDateTime() {
  const [value, setValue] = React.useState<Date | null>(
    new Date(2026, 5, 1, 9, 30)
  )

  return (
    <div className="grid gap-2">
      <Label id="date-picker-date-time-label">Meeting starts</Label>
      <DateTimePicker
        aria-labelledby="date-picker-date-time-label"
        value={value}
        onValueChange={setValue}
      />
      <p className="text-sm text-muted-foreground">
        Value:{" "}
        <code className="font-mono">{value ? value.toString() : "null"}</code>
      </p>
    </div>
  )
}

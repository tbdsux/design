"use client"

import * as React from "react"

import { Button } from "@/registry/default/ui/button"
import { DatePicker } from "@/registry/default/ui/date-picker"
import { Label } from "@/registry/default/ui/label"

export default function DatePickerControlled() {
  const [date, setDate] = React.useState<Date | null>(new Date())

  return (
    <div className="grid gap-2">
      <Label htmlFor="date-picker-controlled">Delivery date</Label>
      <div className="flex items-center gap-2">
        <DatePicker
          id="date-picker-controlled"
          value={date}
          onValueChange={setDate}
        />
        <Button variant="ghost" onClick={() => setDate(null)}>
          Clear
        </Button>
      </div>
      <p className="text-sm text-muted-foreground">
        Value:{" "}
        <code className="font-mono">{date ? date.toDateString() : "null"}</code>
      </p>
    </div>
  )
}

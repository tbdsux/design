"use client"

import * as React from "react"

import { DatePicker } from "@/registry/default/ui/date-picker"
import { Label } from "@/registry/default/ui/label"

export default function DatePickerDemo() {
  const [date, setDate] = React.useState<Date | null>(null)

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-2">
        <Label htmlFor="date-picker-due">Due date</Label>
        <DatePicker id="date-picker-due" value={date} onValueChange={setDate} />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="date-picker-start">Start date</Label>
        <DatePicker id="date-picker-start" placeholder="Pick a start date" />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="date-picker-disabled">Locked date</Label>
        <DatePicker
          id="date-picker-disabled"
          defaultValue={new Date(2026, 0, 15)}
          disabled
        />
      </div>
    </div>
  )
}

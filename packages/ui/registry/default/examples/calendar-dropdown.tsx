"use client"

import * as React from "react"

import { Calendar } from "@/registry/default/ui/calendar"

export default function CalendarDropdown() {
  const [date, setDate] = React.useState<Date | undefined>()

  return (
    <Calendar
      mode="single"
      selected={date}
      onSelect={setDate}
      captionLayout="dropdown"
      defaultMonth={new Date(1990, 0)}
      startMonth={new Date(1920, 0)}
      endMonth={new Date()}
      className="rounded-lg border"
    />
  )
}

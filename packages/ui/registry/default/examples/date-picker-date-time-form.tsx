"use client"

import * as React from "react"

import { Button } from "@/registry/default/ui/button"
import { DateTimePicker } from "@/registry/default/ui/date-picker"
import { Label } from "@/registry/default/ui/label"

export default function DatePickerDateTimeForm() {
  const [submitted, setSubmitted] = React.useState<string | null>(null)

  return (
    <form
      className="flex flex-col gap-3"
      onSubmit={(event) => {
        event.preventDefault()
        const value = new FormData(event.currentTarget).get("starts_at")
        setSubmitted(String(value) || "(empty)")
      }}
    >
      <Label id="date-picker-date-time-form-label">Appointment</Label>
      <DateTimePicker
        aria-labelledby="date-picker-date-time-form-label"
        name="starts_at"
        timeProps={{ min: "09:00", max: "17:00" }}
      />
      <Button type="submit" className="w-fit">
        Submit
      </Button>
      {submitted && (
        <p className="text-sm text-muted-foreground">
          Submitted: <code>{submitted}</code>
        </p>
      )}
    </form>
  )
}

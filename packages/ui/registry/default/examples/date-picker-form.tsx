"use client"

import * as React from "react"

import { Button } from "@/registry/default/ui/button"
import { DatePicker } from "@/registry/default/ui/date-picker"
import { Label } from "@/registry/default/ui/label"

export default function DatePickerForm() {
  const [submitted, setSubmitted] = React.useState<string | null>(null)

  return (
    <form
      className="flex flex-col gap-3"
      onSubmit={(event) => {
        event.preventDefault()
        const value = new FormData(event.currentTarget).get("birthday")
        setSubmitted(String(value) || "(empty)")
      }}
    >
      <Label htmlFor="date-picker-form">Birthday</Label>
      <DatePicker
        id="date-picker-form"
        name="birthday"
        calendarProps={{
          captionLayout: "dropdown",
          startMonth: new Date(1920, 0),
          endMonth: new Date(),
        }}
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

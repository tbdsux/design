"use client"

import * as React from "react"
import { format } from "date-fns"

import { Button } from "@/registry/default/ui/button"
import { Calendar } from "@/registry/default/ui/calendar"
import { Card, CardContent, CardFooter } from "@/registry/default/ui/card"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/registry/default/ui/toggle-group"

// Every 30 minutes from 9:00 to 17:30.
const slots = Array.from({ length: 18 }, (_, i) => {
  const time = new Date(2000, 0, 1, 9, i * 30)
  return { value: format(time, "HH:mm"), label: format(time, "h:mm a") }
})

export default function DatePickerBooking() {
  const [date, setDate] = React.useState<Date | undefined>(
    new Date(2026, 5, 12)
  )
  const [time, setTime] = React.useState<string | undefined>("10:00")
  const label = slots.find((slot) => slot.value === time)?.label

  return (
    <Card className="gap-0 p-0">
      <CardContent className="flex p-0 max-sm:flex-col">
        <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
          defaultMonth={date}
          disabled={{ dayOfWeek: [0, 6] }}
          className="bg-transparent p-4"
        />
        <ToggleGroup
          aria-label="Times"
          orientation="vertical"
          spacing={2}
          value={time ? [time] : []}
          onValueChange={([value]) => value && setTime(value)}
          className="max-h-72 w-full scrollbar-none overflow-y-auto border-t p-4 sm:w-40 sm:border-s sm:border-t-0"
        >
          {slots.map((slot) => (
            <ToggleGroupItem
              key={slot.value}
              value={slot.value}
              variant="outline"
              className="shrink-0 font-normal aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
            >
              {slot.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </CardContent>
      <CardFooter className="gap-4">
        <p className="text-muted-foreground">
          {date && label ? (
            <>
              <span className="font-medium text-foreground">
                {format(date, "EEEE, MMMM d")}
              </span>{" "}
              at <span className="font-medium text-foreground">{label}</span>
            </>
          ) : (
            "Pick a day and a time."
          )}
        </p>
        <Button disabled={!date || !label} className="ms-auto">
          Continue
        </Button>
      </CardFooter>
    </Card>
  )
}

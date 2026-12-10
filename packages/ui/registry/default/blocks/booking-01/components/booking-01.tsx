"use client"

import { useState } from "react"
import { toast } from "sonner"

import { Button } from "@/registry/default/ui/button"
import { Calendar } from "@/registry/default/ui/calendar"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/default/ui/card"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/registry/default/ui/toggle-group"

const times = [
  "9:00",
  "9:30",
  "10:00",
  "11:00",
  "13:30",
  "14:00",
  "15:30",
  "16:00",
]

const dayFormat = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
  month: "long",
  day: "numeric",
})

export function Booking01() {
  const [date, setDate] = useState<Date>()
  const [time, setTime] = useState<string[]>([])

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle className="text-lg">Book a demo</CardTitle>
        <CardDescription>30 minutes with our team, over video.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-6 sm:flex-row">
        <Calendar
          mode="single"
          selected={date}
          onSelect={(day) => {
            setDate(day)
            setTime([])
          }}
          // No bookings in the past or on weekends.
          disabled={[{ before: new Date() }, { dayOfWeek: [0, 6] }]}
          className="rounded-lg border"
        />
        <div className="flex flex-1 flex-col gap-3">
          <p className="text-sm font-medium">
            {date ? dayFormat.format(date) : "Pick a day"}
          </p>
          <ToggleGroup
            variant="outline"
            value={time}
            onValueChange={setTime}
            disabled={!date}
            aria-label="Start time"
            className="grid w-full grid-cols-2"
          >
            {times.map((slot) => (
              <ToggleGroupItem key={slot} value={slot}>
                {slot}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>
      </CardContent>
      <CardFooter className="justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          {date && time[0]
            ? `${dayFormat.format(date)} at ${time[0]}`
            : "Choose a day and a time."}
        </p>
        <Button
          disabled={!date || !time[0]}
          onClick={() =>
            toast("Your demo is booked. Check your email for the invite.")
          }
        >
          Confirm
        </Button>
      </CardFooter>
    </Card>
  )
}

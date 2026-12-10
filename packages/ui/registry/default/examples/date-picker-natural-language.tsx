"use client"

import * as React from "react"
import { parse } from "chrono-node"
import { format } from "date-fns"

import { IconPlaceholder } from "@/components/icon-placeholder"
import { Calendar } from "@/registry/default/ui/calendar"
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/registry/default/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/registry/default/ui/input-group"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/registry/default/ui/popover"

export default function DatePickerNaturalLanguage() {
  const [text, setText] = React.useState("")
  const [open, setOpen] = React.useState(false)
  // forwardDate reads "friday" as the coming one, not the one just gone.
  const [result] = parse(text, new Date(), { forwardDate: true })
  const date = result?.start.date()
  // Without a time ("next friday"), chrono assumes noon: show the day only.
  const hasTime = result?.start.isCertain("hour")

  return (
    <Field className="w-80">
      <FieldLabel htmlFor="date-picker-natural-language">Remind me</FieldLabel>
      <Popover open={open} onOpenChange={setOpen}>
        <InputGroup>
          <InputGroupInput
            id="date-picker-natural-language"
            value={text}
            placeholder="Tomorrow at 9am"
            aria-describedby="date-picker-natural-language-result"
            onChange={(event) => setText(event.target.value)}
          />
          <InputGroupAddon align="inline-end">
            <PopoverTrigger
              render={
                <InputGroupButton size="icon-xs" aria-label="Choose date" />
              }
            >
              <IconPlaceholder
                lucide="CalendarIcon"
                tabler="IconCalendar"
                hugeicons="Calendar01Icon"
                phosphor="CalendarIcon"
                remixicon="RiCalendarLine"
                aria-hidden="true"
              />
            </PopoverTrigger>
          </InputGroupAddon>
        </InputGroup>
        <PopoverContent align="end" className="w-auto p-0">
          <Calendar
            mode="single"
            selected={date}
            defaultMonth={date}
            onSelect={(day) => {
              if (!day) return
              // Write the pick back as text, keeping a time that was typed.
              setText(
                format(day, "MMMM d, yyyy") +
                  (date && hasTime ? format(date, " 'at' h:mm a") : "")
              )
              setOpen(false)
            }}
          />
        </PopoverContent>
      </Popover>
      <FieldDescription
        id="date-picker-natural-language-result"
        aria-live="polite"
      >
        {date
          ? format(date, hasTime ? "PPPP 'at' p" : "PPPP")
          : text
            ? "Keep typing, or pick a day from the calendar."
            : "Try “next friday at 3pm” or “in 3 days”."}
      </FieldDescription>
    </Field>
  )
}

"use client"

import * as React from "react"

import { TimePicker } from "@/registry/default/ui/date-picker"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/registry/default/ui/field"

function toMinutes(time: string) {
  const [hours, minutes] = time.split(":").map(Number)
  return hours * 60 + minutes
}

export default function DatePickerTimeRange() {
  const [opens, setOpens] = React.useState("09:00")
  const [closes, setCloses] = React.useState("17:30")
  const length = toMinutes(closes) - toMinutes(opens)
  // An empty field means a half-typed time: wait for both before judging.
  const invalid = Boolean(opens && closes) && length <= 0

  return (
    <FieldSet className="w-fit">
      <FieldLegend variant="label">Opening hours</FieldLegend>
      <div className="flex items-end gap-2">
        <Field>
          <FieldLabel htmlFor="date-picker-time-range-opens">Opens</FieldLabel>
          <TimePicker
            id="date-picker-time-range-opens"
            value={opens}
            onChange={(event) => setOpens(event.target.value)}
          />
        </Field>
        <span aria-hidden="true" className="pb-1.5 text-muted-foreground">
          –
        </span>
        <Field invalid={invalid}>
          <FieldLabel htmlFor="date-picker-time-range-closes">
            Closes
          </FieldLabel>
          <TimePicker
            id="date-picker-time-range-closes"
            value={closes}
            min={opens}
            aria-invalid={invalid}
            onChange={(event) => setCloses(event.target.value)}
          />
        </Field>
      </div>
      {invalid ? (
        <FieldError>Closing time must be after opening time.</FieldError>
      ) : (
        opens &&
        closes && (
          <FieldDescription>
            Open for {Math.floor(length / 60)} h {length % 60} min.
          </FieldDescription>
        )
      )}
    </FieldSet>
  )
}

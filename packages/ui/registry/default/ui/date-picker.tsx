"use client"

import * as React from "react"
import { format } from "date-fns"
import type { PropsBase } from "react-day-picker"
import { cn } from "cn"

import { IconPlaceholder } from "@/components/icon-placeholder"
import { Button } from "@/registry/default/ui/button"
import { Calendar } from "@/registry/default/ui/calendar"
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
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/registry/default/ui/toggle-group"

// Like Base UI: `undefined` means uncontrolled, `null` means no date.
type DatePickerProps = {
  value?: Date | null
  defaultValue?: Date | null
  onValueChange?: (value: Date | null) => void
  placeholder?: string
  disabled?: boolean
  /** Submits the date as `yyyy-MM-dd` with a form, through a hidden input. */
  name?: string
  id?: string
  className?: string
  /** Passed to the Calendar, e.g. `{ disabled: { before: new Date() } }`. */
  calendarProps?: Omit<PropsBase, "mode" | "required">
  "aria-invalid"?: boolean
}

// An invalid Date, e.g. parsed from bad input, reads as no date instead of throwing.
function validDate(date: Date | null) {
  return date && !Number.isNaN(date.getTime()) ? date : null
}

function DatePicker({
  value,
  defaultValue = null,
  onValueChange,
  placeholder = "Pick a date",
  disabled,
  name,
  id,
  className,
  calendarProps,
  "aria-invalid": ariaInvalid,
}: DatePickerProps) {
  const [open, setOpen] = React.useState(false)
  const [uncontrolledValue, setUncontrolledValue] = React.useState(defaultValue)
  const date = validDate(value === undefined ? uncontrolledValue : value)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        id={id}
        disabled={disabled}
        aria-invalid={ariaInvalid}
        render={
          <Button
            variant="outline"
            data-slot="date-picker"
            data-empty={!date}
            className={cn(
              "w-60 justify-start font-normal data-[empty=true]:text-muted-foreground",
              className
            )}
          />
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
        {date ? format(date, "PPP") : <span>{placeholder}</span>}
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          defaultMonth={date ?? undefined}
          {...calendarProps}
          mode="single"
          selected={date ?? undefined}
          onSelect={(next) => {
            const nextValue = next ?? null
            setUncontrolledValue(nextValue)
            onValueChange?.(nextValue)
            setOpen(false)
          }}
        />
      </PopoverContent>
      {name && (
        <input
          type="hidden"
          name={name}
          disabled={disabled}
          value={date ? format(date, "yyyy-MM-dd") : ""}
        />
      )}
    </Popover>
  )
}

// shortcut: assumes the field shows the default locale's hour cycle, as Chrome and
// Safari do; take an `hour12` prop if a browser ever disagrees.
const hour12 = new Intl.DateTimeFormat(undefined, {
  hour: "numeric",
}).resolvedOptions().hour12

const range = (end: number, step = 1) =>
  Array.from({ length: Math.ceil(end / step) }, (_, i) => i * step)

// Centers the picked option when a column opens. Module-level, so React calls
// it once per mount rather than on every pick.
function scrollToPressed(column: HTMLDivElement | null) {
  const item = column?.querySelector<HTMLElement>("[data-pressed]")
  if (column && item) {
    column.scrollTop =
      item.offsetTop - (column.clientHeight - item.offsetHeight) / 2
  }
}

// A native time field: its value is the browser's "HH:mm" (or "HH:mm:ss")
// string. The clock button swaps Chrome's own popup for columns in our style;
// typing, the arrow keys and phones' time wheels work as before.
function TimePicker({
  className,
  ...props
}: Omit<React.ComponentProps<"input">, "type" | "size">) {
  const groupRef = React.useRef<HTMLDivElement>(null)
  const popupRef = React.useRef<HTMLDivElement>(null)
  // The field's value, read when the popover opens and after each pick.
  const [time, setTime] = React.useState("")
  const parts = time ? time.split(":").map(Number) : undefined
  const [h = 0, m = 0, s = 0] = parts ?? []
  const step = Number(props.step) || 60
  const withSeconds = step % 60 !== 0

  const columns = [
    {
      label: "Hours",
      options: hour12 ? [12, ...range(12).slice(1)] : range(24),
      selected: hour12 ? h % 12 || 12 : h,
      set: (n: number) => [hour12 ? (n % 12) + (h >= 12 ? 12 : 0) : n, m, s],
    },
    {
      label: "Minutes",
      options: range(60, withSeconds ? 1 : step / 60),
      selected: m,
      set: (n: number) => [h, n, s],
    },
    ...(withSeconds
      ? [
          {
            label: "Seconds",
            options: range(60, step < 60 ? Math.max(1, Math.round(step)) : 1),
            selected: s,
            set: (n: number) => [h, m, n],
          },
        ]
      : []),
    ...(hour12
      ? [
          {
            label: "AM/PM",
            options: [0, 12],
            format: (n: number) => (n ? "PM" : "AM"),
            selected: h >= 12 ? 12 : 0,
            set: (n: number) => [(h % 12) + n, m, s],
          },
        ]
      : []),
  ]

  function pick(next: number[]) {
    const input = groupRef.current?.querySelector("input")
    if (!input) return
    const value = next
      .slice(0, withSeconds ? 3 : 2)
      .map((n) => String(n).padStart(2, "0"))
      .join(":")
    // The native setter plus an `input` event makes React run onChange as if
    // the time were typed, whether the field is controlled or not.
    Object.getOwnPropertyDescriptor(
      HTMLInputElement.prototype,
      "value"
    )?.set?.call(input, value)
    input.dispatchEvent(new Event("input", { bubbles: true }))
    setTime(value)
  }

  return (
    <Popover
      onOpenChange={(open) =>
        open && setTime(groupRef.current?.querySelector("input")?.value ?? "")
      }
    >
      <InputGroup
        ref={groupRef}
        data-slot="time-picker"
        className={cn("w-fit", className)}
      >
        <InputGroupInput
          type="time"
          className="tabular-nums dark:scheme-dark [&::-webkit-calendar-picker-indicator]:hidden"
          {...props}
        />
        <InputGroupAddon align="inline-end">
          <PopoverTrigger
            disabled={props.disabled || props.readOnly}
            render={
              <InputGroupButton size="icon-xs" aria-label="Choose time" />
            }
          >
            <IconPlaceholder
              lucide="ClockIcon"
              tabler="IconClock"
              hugeicons="Clock01Icon"
              phosphor="ClockIcon"
              remixicon="RiTimeLine"
              aria-hidden="true"
            />
          </PopoverTrigger>
        </InputGroupAddon>
      </InputGroup>
      <PopoverContent
        ref={popupRef}
        align="end"
        className="w-auto flex-row gap-1 p-1"
        // Focus the picked hour, not the first one, which would scroll its column back to the top.
        initialFocus={() =>
          popupRef.current?.querySelector<HTMLElement>("[data-pressed]") ?? true
        }
      >
        {columns.map((column) => (
          <ToggleGroup
            key={column.label}
            ref={scrollToPressed}
            aria-label={column.label}
            orientation="vertical"
            size="sm"
            spacing={0.5}
            value={parts ? [String(column.selected)] : []}
            onValueChange={([value]) => {
              if (value !== undefined) pick(column.set(Number(value)))
            }}
            // Tabbing into a column lands on its pick, like a radio group,
            // rather than on the first option.
            onFocus={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                event.currentTarget
                  .querySelector<HTMLElement>("[data-pressed]")
                  ?.focus()
              }
            }}
            className="relative max-h-56 scrollbar-none overflow-y-auto"
          >
            {column.options.map((n) => (
              <ToggleGroupItem
                key={n}
                value={String(n)}
                className="rounded-[calc(var(--radius-lg)-(--spacing(1)))] font-normal tabular-nums aria-pressed:bg-primary aria-pressed:text-primary-foreground"
              >
                {column.format?.(n) ?? String(n).padStart(2, "0")}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        ))}
      </PopoverContent>
    </Popover>
  )
}

type DateTimePickerProps = React.ComponentProps<typeof DatePicker> & {
  /** Passed to the time field, e.g. `step`, `min` or `max`. */
  timeProps?: Omit<
    React.ComponentProps<typeof TimePicker>,
    "value" | "defaultValue" | "onChange" | "name" | "disabled"
  >
  "aria-label"?: string
  "aria-labelledby"?: string
}

// "yyyy-MM-dd" + "HH:mm[:ss]" without an offset parses as local time; no time
// means midnight.
function withTime(day: Date, time: string) {
  return new Date(`${format(day, "yyyy-MM-dd")}T${time || "00:00"}`)
}

function DateTimePicker({
  value,
  defaultValue = null,
  onValueChange,
  disabled,
  name,
  className,
  timeProps,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledby,
  ...datePickerProps
}: DateTimePickerProps) {
  const [uncontrolledValue, setUncontrolledValue] = React.useState(defaultValue)
  const date = validDate(value === undefined ? uncontrolledValue : value)
  const timeFormat = Number(timeProps?.step) % 60 ? "HH:mm:ss" : "HH:mm"
  // The field's own text: while someone types, the browser reports "" for a
  // half-entered time, and resetting the field then would eat keystrokes.
  const [time, setTime] = React.useState(date ? format(date, timeFormat) : "")
  // Re-read the time only when the value changes from outside, e.g. a reset.
  const [shownDate, setShownDate] = React.useState(date)
  if (date?.getTime() !== shownDate?.getTime()) {
    setShownDate(date)
    setTime(date ? format(date, timeFormat) : "")
  }

  function change(next: Date | null) {
    setUncontrolledValue(next)
    onValueChange?.(next)
  }

  return (
    <div
      role="group"
      data-slot="date-time-picker"
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledby}
      className={cn("flex flex-wrap gap-2", className)}
    >
      <DatePicker
        {...datePickerProps}
        value={date}
        disabled={disabled}
        onValueChange={(day) => change(day && withTime(day, time))}
      />
      <TimePicker
        aria-label="Time"
        aria-invalid={datePickerProps["aria-invalid"]}
        {...timeProps}
        disabled={disabled}
        value={time}
        onChange={(event) => {
          setTime(event.target.value)
          // An empty field is a time still being typed; the value keeps its time.
          if (!date || !event.target.value) return
          const next = withTime(date, event.target.value)
          setShownDate(next)
          change(next)
        }}
      />
      {name && (
        <input
          type="hidden"
          name={name}
          disabled={disabled}
          value={date ? format(date, `yyyy-MM-dd'T'${timeFormat}`) : ""}
        />
      )}
    </div>
  )
}

export { DatePicker, DateTimePicker, TimePicker }

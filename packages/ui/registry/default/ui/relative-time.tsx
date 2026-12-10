"use client"

import * as React from "react"
import { cn } from "cn"

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/registry/default/ui/tooltip"

const units = [
  ["year", 31_536_000],
  ["month", 2_592_000],
  ["week", 604_800],
  ["day", 86_400],
  ["hour", 3_600],
  ["minute", 60],
  ["second", 1],
] as const

function formatRelative(
  seconds: number,
  locale: Intl.LocalesArgument,
  format: Intl.RelativeTimeFormatOptions
) {
  const abs = Math.abs(seconds)
  let index = units.findIndex(([, size]) => abs >= size)
  if (index === -1) index = units.length - 1
  let value = Math.round(abs / units[index][1])
  // Rounding can fill the next unit: 59.6 minutes is "1 hour ago", not "60 minutes ago".
  if (index > 0 && value * units[index][1] >= units[index - 1][1]) {
    index--
    value = 1
  }
  return new Intl.RelativeTimeFormat(locale, format).format(
    Math.sign(seconds) * value,
    units[index][0]
  )
}

const subscribeNever = () => () => {}

function RelativeTime({
  date,
  locale,
  format = { numeric: "auto" },
  className,
  ...props
}: Omit<React.ComponentProps<"time">, "dateTime" | "children"> & {
  date: Date | string | number
  locale?: Intl.LocalesArgument
  format?: Intl.RelativeTimeFormatOptions
}) {
  const target = new Date(date).getTime()
  const [now, setNow] = React.useState(() => Date.now())
  // False on the server and while hydrating, true from the next render on.
  const hydrated = React.useSyncExternalStore(
    subscribeNever,
    () => true,
    () => false
  )

  // Ticks each second, minute or hour, as often as the text can change.
  React.useEffect(() => {
    let timer: ReturnType<typeof setTimeout>
    const schedule = () => {
      const elapsed = Math.abs(target - Date.now()) / 1000
      const delay = elapsed < 60 ? 1_000 : elapsed < 3_600 ? 60_000 : 3_600_000
      timer = setTimeout(() => {
        setNow(Date.now())
        schedule()
      }, delay)
    }
    schedule()
    return () => clearTimeout(timer)
  }, [target])

  // An invalid date renders nothing instead of throwing.
  if (Number.isNaN(target)) return null

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <time
            data-slot="relative-time"
            dateTime={new Date(target).toISOString()}
            // Focusable, so the full date opens from the keyboard too.
            tabIndex={0}
            // The server's clock and locale aren't the reader's. The text is
            // allowed to differ while hydrating, then re-rendered below.
            suppressHydrationWarning
            className={cn(
              "rounded-xs tabular-nums outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
              className
            )}
            {...props}
          />
        }
      >
        {/* A new key swaps in the reader's text once hydrated; React won't patch a suppressed mismatch itself. */}
        <React.Fragment key={String(hydrated)}>
          {formatRelative((target - now) / 1000, locale, format)}
        </React.Fragment>
      </TooltipTrigger>
      <TooltipContent>
        {new Intl.DateTimeFormat(locale, {
          dateStyle: "full",
          timeStyle: "short",
        }).format(target)}
      </TooltipContent>
    </Tooltip>
  )
}

export { RelativeTime }

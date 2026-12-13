"use client"

import * as React from "react"
import { cn } from "cn"

// Stays mounted so it can slide out; inert while closed keeps it out of reach.
function SaveBar({
  open,
  className,
  "aria-label": label = "Unsaved changes",
  onFocus,
  ...props
}: React.ComponentProps<"div"> & { open: boolean }) {
  const returnFocus = React.useRef<{ bar: HTMLElement; to: HTMLElement }>(null)

  // Closing turns the focused Save or Reset inert, which would drop focus to
  // <body>. Before that happens, send it back to where it came from.
  React.useLayoutEffect(() => {
    const { bar, to } = returnFocus.current ?? {}
    if (!open && bar?.contains(document.activeElement)) to?.focus()
  }, [open])

  return (
    <>
      {/* Showing the bar moves no focus, so say it out loud. */}
      <div role="status" className="sr-only">
        {open ? label : ""}
      </div>
      <div
        data-slot="save-bar"
        data-open={open ? "" : undefined}
        data-closed={open ? undefined : ""}
        role="region"
        aria-label={label}
        inert={!open}
        className={cn(
          "@container fixed inset-x-4 bottom-4 z-50 mx-auto flex max-w-xl flex-wrap items-center justify-end gap-2 rounded-xl bg-popover p-2 ps-4 text-sm text-popover-foreground shadow-lg ring-1 ring-foreground/10 transition-[translate,opacity] duration-200 ease-out motion-reduce:transition-none data-closed:translate-y-full data-closed:opacity-0 [&>p]:grow [&>p]:basis-full @sm:[&>p]:basis-0",
          className
        )}
        onFocus={(event) => {
          onFocus?.(event)
          const from = event.relatedTarget
          if (
            from instanceof HTMLElement &&
            !event.currentTarget.contains(from)
          )
            returnFocus.current = { bar: event.currentTarget, to: from }
        }}
        {...props}
      />
    </>
  )
}

export { SaveBar }

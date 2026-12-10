"use client"

import * as React from "react"
import type { Popover as PopoverPrimitive } from "@base-ui/react/popover"
import { cn } from "cn"

import { useControllableState } from "@/registry/default/hooks/use-controllable-state"
import { Button } from "@/registry/default/ui/button"
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@/registry/default/ui/popover"

type TourStep = {
  // A CSS selector or a ref to the element the step points at.
  target: string | React.RefObject<Element | null>
  title: React.ReactNode
  description?: React.ReactNode
  side?: React.ComponentProps<typeof PopoverContent>["side"]
  align?: React.ComponentProps<typeof PopoverContent>["align"]
}

function Tour({
  steps,
  step,
  defaultStep = 0,
  onStepChange,
  onOpenChangeComplete,
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof Popover>, "actionsRef" | "children"> & {
  steps: TourStep[]
  step?: number
  defaultStep?: number
  onStepChange?: (step: number) => void
  className?: string
  children?: React.ReactNode
}) {
  const [index, setIndex] = useControllableState({
    value: step,
    defaultValue: defaultStep,
    onChange: onStepChange,
  })
  const actionsRef = React.useRef<PopoverPrimitive.Root.Actions>(null)
  const nextRef = React.useRef<HTMLButtonElement>(null)
  const current = steps[index]
  const last = index === steps.length - 1
  const target = current?.target
  // A new ref for each step, which is what tells the popover to move. A
  // selector becomes a ref that looks its element up when read.
  const anchor = React.useMemo<React.RefObject<Element | null>>(
    () =>
      typeof target === "string"
        ? {
            get current() {
              return document.querySelector(target)
            },
          }
        : (target ?? { current: null }),
    [target]
  )

  // A ref callback, so it runs when the popup opens and again on each new target.
  const scrollToTarget = React.useCallback(
    (node: HTMLElement | null) => {
      if (!node) return
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches
      anchor.current?.scrollIntoView({
        block: "center",
        behavior: reduce ? "instant" : "smooth",
      })
    },
    [anchor]
  )

  // No steps: nothing to show, but the trigger and other children stay.
  if (!current) return <Popover {...props}>{children}</Popover>

  return (
    <Popover
      actionsRef={actionsRef}
      // Back to the first step once closed, so the next run starts over.
      onOpenChangeComplete={(open) => {
        if (!open) setIndex(defaultStep)
        onOpenChangeComplete?.(open)
      }}
      {...props}
    >
      {children}
      <PopoverContent
        ref={scrollToTarget}
        data-slot="tour"
        anchor={anchor}
        side={current.side}
        align={current.align}
        sideOffset={8}
        // Next, not Skip, so pressing Enter right away moves the tour on.
        initialFocus={nextRef}
        className={cn("w-80 gap-4 p-4", className)}
      >
        {/* Live, so screen readers read each new step; focus stays on Next. */}
        <div aria-live="polite" className="flex flex-col gap-1">
          <p
            data-slot="tour-step-count"
            className="text-xs text-muted-foreground tabular-nums"
          >
            Step {index + 1} of {steps.length}
          </p>
          <PopoverTitle className="text-base">{current.title}</PopoverTitle>
          {current.description && (
            <PopoverDescription>{current.description}</PopoverDescription>
          )}
        </div>
        <div className="flex items-center gap-2">
          {!last && (
            <PopoverClose render={<Button variant="ghost" size="sm" />}>
              Skip
            </PopoverClose>
          )}
          <Button
            variant="outline"
            size="sm"
            className="ms-auto aria-disabled:opacity-50"
            // Stays focusable on the first step, so going back doesn't drop focus.
            focusableWhenDisabled
            disabled={index === 0}
            onClick={() => setIndex(index - 1)}
          >
            Previous
          </Button>
          <Button
            ref={nextRef}
            size="sm"
            onClick={() =>
              last ? actionsRef.current?.close() : setIndex(index + 1)
            }
          >
            {last ? "Finish" : "Next"}
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  )
}

function TourTrigger(props: React.ComponentProps<typeof PopoverTrigger>) {
  return <PopoverTrigger data-slot="tour-trigger" {...props} />
}

export { Tour, TourTrigger, type TourStep }

"use client"

import * as React from "react"
import { cn } from "cn"

import { IconPlaceholder } from "@/components/icon-placeholder"

type StepState = "complete" | "current" | "upcoming"

const StepperContext = React.createContext<{
  value: number
  orientation: "horizontal" | "vertical"
}>({ value: 1, orientation: "horizontal" })

const StepperItemContext = React.createContext<{
  step: number
  state: StepState
}>({ step: 1, state: "upcoming" })

function Stepper({
  className,
  value,
  orientation = "horizontal",
  ...props
}: React.ComponentProps<"ol"> & {
  /** The current step, counted from 1. Steps before it show as complete. */
  value: number
  orientation?: "horizontal" | "vertical"
}) {
  return (
    <StepperContext value={{ value, orientation }}>
      <ol
        data-slot="stepper"
        data-orientation={orientation}
        className={cn(
          "group/stepper flex w-full data-[orientation=vertical]:flex-col",
          className
        )}
        {...props}
      />
    </StepperContext>
  )
}

function StepperItem({
  className,
  step,
  ...props
}: React.ComponentProps<"li"> & { step: number }) {
  const { value } = React.useContext(StepperContext)
  const state: StepState =
    step < value ? "complete" : step === value ? "current" : "upcoming"

  return (
    <StepperItemContext value={{ step, state }}>
      <li
        data-slot="stepper-item"
        data-state={state}
        aria-current={state === "current" ? "step" : undefined}
        className={cn(
          // The connector runs from this step's indicator to the next one's.
          "relative flex flex-1 gap-3 not-last:after:absolute not-last:after:bg-border data-[state=complete]:not-last:after:bg-primary",
          "group-data-[orientation=horizontal]/stepper:flex-col group-data-[orientation=horizontal]/stepper:items-center group-data-[orientation=horizontal]/stepper:text-center group-data-[orientation=horizontal]/stepper:not-last:after:inset-s-[calc(50%+(--spacing(5)))] group-data-[orientation=horizontal]/stepper:not-last:after:inset-e-[calc(-50%+(--spacing(5)))] group-data-[orientation=horizontal]/stepper:not-last:after:top-4 group-data-[orientation=horizontal]/stepper:not-last:after:h-px",
          "group-data-[orientation=vertical]/stepper:pb-6 group-data-[orientation=vertical]/stepper:not-last:after:inset-s-4 group-data-[orientation=vertical]/stepper:not-last:after:top-10 group-data-[orientation=vertical]/stepper:not-last:after:bottom-2 group-data-[orientation=vertical]/stepper:not-last:after:w-px group-data-[orientation=vertical]/stepper:last:pb-0",
          className
        )}
        {...props}
      />
    </StepperItemContext>
  )
}

function StepperIndicator({
  className,
  children,
  ...props
}: React.ComponentProps<"span">) {
  const { step, state } = React.useContext(StepperItemContext)

  return (
    <span
      data-slot="stepper-indicator"
      data-state={state}
      className={cn(
        "flex size-8 shrink-0 items-center justify-center rounded-full border text-sm font-medium tabular-nums transition-colors data-[state=complete]:border-primary data-[state=complete]:bg-primary data-[state=complete]:text-primary-foreground data-[state=current]:border-primary data-[state=current]:text-foreground data-[state=upcoming]:text-muted-foreground [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      {state === "complete" && <span className="sr-only">Completed: </span>}
      <span aria-hidden="true" className="contents">
        {children ??
          (state === "complete" ? (
            <IconPlaceholder
              lucide="CheckIcon"
              tabler="IconCheck"
              hugeicons="Tick02Icon"
              phosphor="CheckIcon"
              remixicon="RiCheckLine"
              aria-hidden="true"
            />
          ) : (
            step
          ))}
      </span>
    </span>
  )
}

function StepperContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="stepper-content"
      className={cn("flex min-w-0 flex-col gap-0.5 pt-1.5", className)}
      {...props}
    />
  )
}

function StepperTitle({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="stepper-title"
      className={cn(
        "text-sm font-medium in-data-[state=upcoming]:text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function StepperDescription({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="stepper-description"
      className={cn("text-sm text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Stepper,
  StepperItem,
  StepperIndicator,
  StepperContent,
  StepperTitle,
  StepperDescription,
}

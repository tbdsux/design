"use client"

import * as React from "react"
import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cn } from "cn"

type Orientation = "vertical" | "horizontal"
type Variant = "default" | "alternate"
type Status = "completed" | "active" | "pending"

const TimelineContext = React.createContext<{
  orientation: Orientation
  variant: Variant
  activeIndex?: number
}>({ orientation: "vertical", variant: "default" })

const TimelineItemIndexContext = React.createContext({ index: 0, last: true })

function useTimelineItem() {
  const { orientation, variant, activeIndex } =
    React.useContext(TimelineContext)
  const { index, last } = React.useContext(TimelineItemIndexContext)
  const status: Status =
    activeIndex === undefined || index > activeIndex
      ? "pending"
      : index < activeIndex
        ? "completed"
        : "active"

  return {
    orientation,
    layout: `${orientation}-${variant}` as const,
    status,
    last,
    // In the alternate variant, every second item sits on the other side of the line.
    flipped: variant === "alternate" && index % 2 === 1,
  }
}

function Timeline({
  orientation = "vertical",
  variant = "default",
  activeIndex,
  className,
  render,
  children,
  ...props
}: useRender.ComponentProps<"ol"> & {
  orientation?: Orientation
  variant?: Variant
  /** The current item, counted from 0. Items before it are completed, items after it pending. */
  activeIndex?: number
}) {
  // Items learn their position from here, so they must be direct children (an array from map is fine).
  const items = React.Children.toArray(children)

  return useRender({
    defaultTagName: "ol",
    props: mergeProps<"ol">(
      {
        className: cn(
          "relative flex w-full [--timeline-connector-thickness:0.125rem] [--timeline-dot-size:0.875rem]",
          orientation === "vertical" && "flex-col",
          className
        ),
        children: (
          <TimelineContext value={{ orientation, variant, activeIndex }}>
            {items.map((item, index) => (
              <TimelineItemIndexContext
                key={(item as React.ReactElement).key ?? index}
                value={{ index, last: index === items.length - 1 }}
              >
                {item}
              </TimelineItemIndexContext>
            ))}
          </TimelineContext>
        ),
      },
      props
    ),
    render,
    state: {
      slot: "timeline",
      orientation,
      variant,
    },
  })
}

function TimelineItem({
  className,
  render,
  ...props
}: useRender.ComponentProps<"li">) {
  const { layout, status, flipped } = useTimelineItem()

  return useRender({
    defaultTagName: "li",
    props: mergeProps<"li">(
      {
        "aria-current": status === "active" ? "step" : undefined,
        className: cn(
          "relative flex",
          {
            "vertical-default": "gap-3 pb-8 last:pb-0",
            "horizontal-default": "flex-col gap-3 pe-8 last:pe-0",
            "vertical-alternate": cn(
              "w-1/2 pb-8 last:pb-0",
              flipped ? "ms-auto ps-6" : "pe-6"
            ),
            "horizontal-alternate":
              "grid grid-rows-[1fr_auto_1fr] gap-3 pe-8 last:pe-0",
          }[layout],
          className
        ),
      },
      props
    ),
    render,
    state: {
      slot: "timeline-item",
      status,
    },
  })
}

function TimelineDot({
  className,
  render,
  ...props
}: useRender.ComponentProps<"div">) {
  const { layout, status, flipped } = useTimelineItem()

  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        "aria-hidden": true,
        className: cn(
          "flex size-(--timeline-dot-size) shrink-0 items-center justify-center rounded-full border-2 bg-background",
          {
            completed: "border-primary bg-primary text-primary-foreground",
            active: "border-primary",
            pending: "border-border text-muted-foreground",
          }[status],
          // The dot sits on the center line, half over each column.
          layout === "vertical-alternate" &&
            cn(
              "absolute top-0",
              flipped
                ? "inset-s-[calc(var(--timeline-dot-size)/-2)]"
                : "inset-e-[calc(var(--timeline-dot-size)/-2)]"
            ),
          layout === "horizontal-alternate" && "row-start-2",
          className
        ),
      },
      props
    ),
    render,
    state: {
      slot: "timeline-dot",
      status,
    },
  })
}

function TimelineConnector({
  className,
  render,
  ...props
}: useRender.ComponentProps<"div">) {
  const { orientation, layout, status, last, flipped } = useTimelineItem()
  // The line into the next item fills once that item is reached.
  const completed = status === "completed"

  const element = useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        "aria-hidden": true,
        className: cn(
          // Runs from the edge of this item's dot to the edge of the next one's.
          "absolute",
          completed ? "bg-primary" : "bg-border",
          orientation === "vertical"
            ? "top-(--timeline-dot-size) bottom-0 w-(--timeline-connector-thickness)"
            : "inset-s-(--timeline-dot-size) inset-e-0 top-[calc(var(--timeline-dot-size)/2-var(--timeline-connector-thickness)/2)] h-(--timeline-connector-thickness)",
          {
            "vertical-default":
              "inset-s-[calc(var(--timeline-dot-size)/2-var(--timeline-connector-thickness)/2)]",
            "vertical-alternate": flipped
              ? "inset-s-[calc(var(--timeline-connector-thickness)/-2)]"
              : "inset-e-[calc(var(--timeline-connector-thickness)/-2)]",
            "horizontal-default": "",
            "horizontal-alternate": "row-start-2",
          }[layout],
          className
        ),
      },
      props
    ),
    render,
    state: {
      slot: "timeline-connector",
      status,
      completed,
    },
  })

  return last ? null : element
}

function TimelineContent({
  className,
  render,
  ...props
}: useRender.ComponentProps<"div">) {
  const { layout, status, flipped } = useTimelineItem()

  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      {
        className: cn(
          "flex min-w-0 flex-1 flex-col gap-1",
          layout === "vertical-alternate" && !flipped && "text-end",
          layout === "horizontal-alternate" &&
            (flipped ? "row-start-1 self-end" : "row-start-3"),
          className
        ),
      },
      props
    ),
    render,
    state: {
      slot: "timeline-content",
      status,
    },
  })
}

function TimelineHeader({
  className,
  render,
  ...props
}: useRender.ComponentProps<"div">) {
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      { className: cn("flex flex-col gap-1", className) },
      props
    ),
    render,
    state: { slot: "timeline-header" },
  })
}

function TimelineTitle({
  className,
  render,
  ...props
}: useRender.ComponentProps<"div">) {
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      { className: cn("text-sm leading-snug font-medium", className) },
      props
    ),
    render,
    state: { slot: "timeline-title" },
  })
}

function TimelineDescription({
  className,
  render,
  ...props
}: useRender.ComponentProps<"div">) {
  return useRender({
    defaultTagName: "div",
    props: mergeProps<"div">(
      { className: cn("text-sm text-muted-foreground", className) },
      props
    ),
    render,
    state: { slot: "timeline-description" },
  })
}

function TimelineTime({
  className,
  render,
  ...props
}: useRender.ComponentProps<"time">) {
  return useRender({
    defaultTagName: "time",
    props: mergeProps<"time">(
      {
        className: cn("text-xs text-muted-foreground tabular-nums", className),
      },
      props
    ),
    render,
    state: { slot: "timeline-time" },
  })
}

export {
  Timeline,
  TimelineItem,
  TimelineDot,
  TimelineConnector,
  TimelineContent,
  TimelineHeader,
  TimelineTitle,
  TimelineDescription,
  TimelineTime,
}

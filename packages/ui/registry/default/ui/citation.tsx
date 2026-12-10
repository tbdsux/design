"use client"

import * as React from "react"
import { cn } from "cn"

import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/registry/default/ui/hover-card"

const Citation = HoverCard

function CitationTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof HoverCardTrigger>) {
  return (
    <HoverCardTrigger
      data-slot="citation-trigger"
      className={cn(
        "relative -top-px inline-flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-muted px-1 align-middle text-[0.6875rem] leading-none font-medium text-muted-foreground tabular-nums no-underline transition-colors outline-none hover:bg-primary hover:text-primary-foreground focus-visible:ring-3 focus-visible:ring-ring/50 data-popup-open:bg-primary data-popup-open:text-primary-foreground",
        className
      )}
      {...props}
    >
      <span className="sr-only">Source </span>
      {children}
    </HoverCardTrigger>
  )
}

function CitationContent({
  className,
  side = "top",
  ...props
}: React.ComponentProps<typeof HoverCardContent>) {
  return (
    <HoverCardContent
      data-slot="citation-content"
      side={side}
      className={cn("flex w-72 flex-col gap-1.5 p-3", className)}
      {...props}
    />
  )
}

function CitationSource({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="citation-source"
      className={cn(
        "flex min-w-0 items-center gap-1.5 text-xs text-muted-foreground [&_img]:size-4 [&_img]:shrink-0 [&_img]:rounded-sm [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5",
        className
      )}
      {...props}
    />
  )
}

function CitationTitle({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="citation-title"
      className={cn("line-clamp-2 leading-snug font-medium", className)}
      {...props}
    />
  )
}

function CitationDescription({
  className,
  ...props
}: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="citation-description"
      className={cn("line-clamp-3 text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Citation,
  CitationTrigger,
  CitationContent,
  CitationSource,
  CitationTitle,
  CitationDescription,
}

"use client"

import { Toolbar as ToolbarPrimitive } from "@base-ui/react/toolbar"
import { type VariantProps } from "class-variance-authority"
import { cn } from "cn"

import { Input } from "@/registry/default/ui/input"
import { toggleVariants } from "@/registry/default/ui/toggle"

function Toolbar({ className, ...props }: ToolbarPrimitive.Root.Props) {
  return (
    <ToolbarPrimitive.Root
      data-slot="toolbar"
      className={cn(
        "flex w-fit items-center gap-1 rounded-lg border bg-background p-1 data-vertical:flex-col data-vertical:items-stretch",
        className
      )}
      {...props}
    />
  )
}

function ToolbarGroup({ className, ...props }: ToolbarPrimitive.Group.Props) {
  return (
    <ToolbarPrimitive.Group
      data-slot="toolbar-group"
      className={cn(
        "flex items-center gap-1 data-vertical:flex-col data-vertical:items-stretch",
        className
      )}
      {...props}
    />
  )
}

function ToolbarButton({
  className,
  variant = "default",
  size = "default",
  ...props
}: ToolbarPrimitive.Button.Props & VariantProps<typeof toggleVariants>) {
  return (
    <ToolbarPrimitive.Button
      data-slot="toolbar-button"
      className={cn(
        toggleVariants({ variant, size }),
        // The toolbar's radius minus its padding and border, so corners nest evenly.
        "rounded-[calc(var(--radius-lg)-(--spacing(1))-1px)]",
        // Disabled buttons stay focusable and hoverable (for tooltips), so they get
        // data-disabled, not :disabled. Base UI ignores their clicks.
        "data-disabled:opacity-50 data-disabled:hover:bg-transparent",
        className
      )}
      {...props}
    />
  )
}

function ToolbarLink({ className, ...props }: ToolbarPrimitive.Link.Props) {
  return (
    <ToolbarPrimitive.Link
      data-slot="toolbar-link"
      className={cn(
        "inline-flex h-8 items-center rounded-[calc(var(--radius-lg)-(--spacing(1))-1px)] px-2.5 text-sm text-muted-foreground underline-offset-4 outline-none hover:text-foreground hover:underline focus-visible:ring-3 focus-visible:ring-ring/50",
        className
      )}
      {...props}
    />
  )
}

function ToolbarInput({ className, ...props }: ToolbarPrimitive.Input.Props) {
  return (
    <ToolbarPrimitive.Input
      data-slot="toolbar-input"
      render={<Input />}
      className={cn(
        "w-40 rounded-[calc(var(--radius-lg)-(--spacing(1))-1px)]",
        className
      )}
      {...props}
    />
  )
}

function ToolbarSeparator({
  className,
  ...props
}: ToolbarPrimitive.Separator.Props) {
  return (
    <ToolbarPrimitive.Separator
      data-slot="toolbar-separator"
      className={cn(
        "shrink-0 bg-border data-horizontal:my-0.5 data-horizontal:h-px data-vertical:mx-0.5 data-vertical:h-4 data-vertical:w-px",
        className
      )}
      {...props}
    />
  )
}

export {
  Toolbar,
  ToolbarGroup,
  ToolbarButton,
  ToolbarLink,
  ToolbarInput,
  ToolbarSeparator,
}

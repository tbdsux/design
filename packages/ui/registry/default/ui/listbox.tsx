"use client"

import { ListboxPreview as ListboxPrimitive } from "@base-ui/react/listbox"
import { cn } from "cn"

import { IconPlaceholder } from "@/components/icon-placeholder"

// Built on Base UI's Listbox, which is in preview: its API may change before it's stable.
const Listbox = ListboxPrimitive.Root

function ListboxLabel({ className, ...props }: ListboxPrimitive.Label.Props) {
  return (
    <ListboxPrimitive.Label
      data-slot="listbox-label"
      className={cn(
        "w-fit cursor-default text-sm leading-none font-medium select-none",
        className
      )}
      {...props}
    />
  )
}

function ListboxList({ className, ...props }: ListboxPrimitive.List.Props) {
  return (
    <ListboxPrimitive.List
      data-slot="listbox-list"
      className={cn(
        "flex max-h-72 min-w-48 flex-col scroll-py-1 overflow-y-auto overscroll-contain rounded-lg border border-input p-1 outline-none transition-colors has-focus-visible:border-ring has-focus-visible:ring-3 has-focus-visible:ring-ring/50 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 data-disabled:opacity-50 data-[orientation=horizontal]:flex-row dark:bg-input/30",
        className
      )}
      {...props}
    />
  )
}

function ListboxItem({
  className,
  children,
  ...props
}: ListboxPrimitive.Item.Props) {
  return (
    <ListboxPrimitive.Item
      data-slot="listbox-item"
      className={cn(
        "relative flex w-full cursor-default items-center gap-1.5 rounded-[calc(var(--radius-lg)-(--spacing(1)))] py-1 pe-8 ps-1.5 text-sm outline-hidden select-none hover:bg-accent/50 focus-visible:bg-accent focus-visible:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      {children}
      <ListboxPrimitive.ItemIndicator
        render={
          <span className="pointer-events-none absolute inset-e-2 flex size-4 items-center justify-center" />
        }
      >
        <IconPlaceholder
          lucide="CheckIcon"
          tabler="IconCheck"
          hugeicons="Tick02Icon"
          phosphor="CheckIcon"
          remixicon="RiCheckLine"
          aria-hidden="true"
          className="pointer-events-none"
        />
      </ListboxPrimitive.ItemIndicator>
    </ListboxPrimitive.Item>
  )
}

function ListboxGroup({ className, ...props }: ListboxPrimitive.Group.Props) {
  return (
    <ListboxPrimitive.Group
      data-slot="listbox-group"
      className={cn("not-first:mt-1", className)}
      {...props}
    />
  )
}

function ListboxGroupLabel({
  className,
  ...props
}: ListboxPrimitive.GroupLabel.Props) {
  return (
    <ListboxPrimitive.GroupLabel
      data-slot="listbox-group-label"
      className={cn("px-1.5 py-1 text-xs text-muted-foreground", className)}
      {...props}
    />
  )
}

export {
  Listbox,
  ListboxGroup,
  ListboxGroupLabel,
  ListboxItem,
  ListboxLabel,
  ListboxList,
}

"use client"

import * as React from "react"
import {
  Accessibility,
  defaultPreset,
  type DragDropManager,
  type DragEndEvent,
  type Draggable,
  type DragOverEvent,
  type DragStartEvent,
} from "@dnd-kit/dom"
import { move } from "@dnd-kit/helpers"
import { DragDropProvider } from "@dnd-kit/react"
import { isSortable, useSortable } from "@dnd-kit/react/sortable"
import { cn } from "cn"

import { IconPlaceholder } from "@/components/icon-placeholder"
import { Button } from "@/registry/default/ui/button"

type SortableId = string | number
type SortableItems = { id: SortableId }[]
type SortableValue = SortableItems | Record<string, SortableItems>

// Screen readers hear the item's label and its place, never its id.
function labelOf(item: Draggable) {
  return (item.data?.label as string | undefined) ?? String(item.id)
}

function place(
  manager: DragDropManager,
  source: Draggable,
  index: number,
  group: SortableId | undefined
) {
  let count = 1
  for (const item of manager.registry.draggables) {
    if (item !== source && isSortable(item) && item.group === group) count++
  }
  const where = group === undefined ? "" : ` in ${group}`
  return `position ${index + 1} of ${count}${where}`
}

// Where each drag started, for the cancel message. dnd-kit's own initialGroup
// follows the item once React has moved it to another group.
const origins = new WeakMap<DragDropManager, string>()

const plugins = [
  ...defaultPreset.plugins.filter((plugin) => plugin !== Accessibility),
  Accessibility.configure({
    announcements: {
      dragstart(
        { operation: { source } }: DragStartEvent,
        manager: DragDropManager
      ) {
        if (!isSortable(source)) return undefined
        const origin = place(manager, source, source.index, source.group)
        origins.set(manager, origin)
        return `Picked up ${labelOf(source)}, ${origin}.`
      },
      // Runs before the item moves, so it reads the place of the item it moves onto.
      dragover(
        { operation: { source, target } }: DragOverEvent,
        manager: DragDropManager
      ) {
        if (!isSortable(source) || !target || source.id === target.id) {
          return undefined
        }
        return isSortable(target)
          ? `${labelOf(source)} moved to ${place(manager, source, target.index, target.group)}.`
          : `${labelOf(source)} moved to ${target.id}.`
      },
      dragend(
        { operation: { source }, canceled }: DragEndEvent,
        manager: DragDropManager
      ) {
        if (!isSortable(source)) return undefined
        return canceled
          ? `Canceled. ${labelOf(source)} is back at ${origins.get(manager)}.`
          : `Dropped ${labelOf(source)} at ${place(manager, source, source.index, source.group)}.`
      },
    },
  }),
]

function Sortable<T extends SortableValue>({
  value,
  onValueChange,
  children,
}: {
  value: T
  onValueChange: (value: T) => void
  children: React.ReactNode
}) {
  // Groups (columns) update while dragging: an item that changes parent has to be
  // moved by React, before the drag plugin moves its DOM node and React loses track.
  const grouped = !Array.isArray(value)
  const before = React.useRef(value)
  const latest = React.useRef(value)

  return (
    <DragDropProvider
      plugins={plugins}
      onDragStart={() => {
        before.current = latest.current = value
      }}
      onDragOver={(event) => {
        if (!grouped) return
        const next = move(latest.current, event)
        if (next === latest.current) return
        latest.current = next
        onValueChange(next)
      }}
      onDragEnd={(event) => {
        if (grouped) {
          if (event.canceled) onValueChange(before.current)
        } else if (!event.canceled) {
          onValueChange(move(value, event))
        }
      }}
    >
      {children}
    </DragDropProvider>
  )
}

const SortableItemContext = React.createContext<{
  handleRef: (element: Element | null) => void
  label?: string
} | null>(null)

// Sets a ref the way React does, so our ref and the caller's both get the node.
function setRef<T>(ref: React.Ref<T> | undefined, node: T | null) {
  if (typeof ref === "function") ref(node)
  else if (ref) ref.current = node
}

// With a SortableHandle inside, only the handle drags. Without one, the whole item does.
function SortableItem({
  id,
  index,
  group,
  label,
  disabled,
  className,
  ref: forwardedRef,
  ...props
}: React.ComponentProps<"li"> & {
  id: SortableId
  index: number
  group?: SortableId
  label?: string
  disabled?: boolean
}) {
  const { ref, handleRef, isDragSource } = useSortable({
    id,
    index,
    group,
    disabled,
    type: "item",
    accept: "item",
    data: { label },
  })
  const mergedRef = React.useCallback(
    (node: HTMLLIElement | null) => {
      setRef(ref, node)
      setRef(forwardedRef, node)
    },
    [ref, forwardedRef]
  )

  return (
    <SortableItemContext.Provider value={{ handleRef, label }}>
      <li
        ref={mergedRef}
        data-slot="sortable-item"
        data-dragging={isDragSource || undefined}
        className={cn(
          "flex items-center gap-2 rounded-lg border bg-card p-2 text-sm text-card-foreground data-dragging:shadow-lg",
          className
        )}
        {...props}
      />
    </SortableItemContext.Provider>
  )
}

function SortableHandle({
  className,
  ref: forwardedRef,
  ...props
}: React.ComponentProps<typeof Button>) {
  const context = React.useContext(SortableItemContext)
  const handleRef = context?.handleRef
  const mergedRef = React.useCallback(
    (node: HTMLButtonElement | null) => {
      setRef(handleRef, node)
      setRef(forwardedRef, node)
    },
    [handleRef, forwardedRef]
  )

  return (
    <Button
      ref={mergedRef}
      data-slot="sortable-handle"
      variant="ghost"
      size="icon-xs"
      aria-label={context?.label ? `Move ${context.label}` : "Move"}
      className={cn(
        "cursor-grab touch-none text-muted-foreground active:cursor-grabbing",
        className
      )}
      {...props}
    >
      <IconPlaceholder
        lucide="GripVerticalIcon"
        tabler="IconGripVertical"
        hugeicons="DragDropVerticalIcon"
        phosphor="DotsSixVerticalIcon"
        remixicon="RiDraggable"
        aria-hidden="true"
      />
    </Button>
  )
}

export {
  Sortable,
  SortableItem,
  SortableHandle,
  type SortableId,
  type SortableValue,
}

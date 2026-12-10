"use client"

import * as React from "react"
import { useDroppable } from "@dnd-kit/react"
import { cn } from "cn"

import {
  Sortable,
  SortableItem,
  type SortableId,
} from "@/registry/default/ui/sortable"

type KanbanValue = Record<string, { id: SortableId }[]>

const KanbanColumnContext = React.createContext<{
  id: string
  titleId: string
} | null>(null)

function Kanban<T extends KanbanValue>({
  value,
  onValueChange,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  value: T
  onValueChange: (value: T) => void
}) {
  return (
    <Sortable value={value} onValueChange={onValueChange}>
      <div
        data-slot="kanban"
        className={cn(
          "flex w-full items-start gap-3 overflow-x-auto",
          className
        )}
        {...props}
      />
    </Sortable>
  )
}

// Sets a ref the way React does, so our ref and the caller's both get the node.
function setRef<T>(ref: React.Ref<T> | undefined, node: T | null) {
  if (typeof ref === "function") ref(node)
  else if (ref) ref.current = node
}

// Also a drop target, so a card can land in an empty column.
function KanbanColumn({
  id,
  className,
  ref: forwardedRef,
  ...props
}: Omit<React.ComponentProps<"div">, "id"> & { id: string }) {
  const titleId = React.useId()
  const { ref, isDropTarget } = useDroppable({
    id,
    type: "column",
    accept: "item",
    // CollisionPriority.Low: a card under the pointer wins over its column.
    collisionPriority: 1,
  })
  const mergedRef = React.useCallback(
    (node: HTMLDivElement | null) => {
      setRef(ref, node)
      setRef(forwardedRef, node)
    },
    [ref, forwardedRef]
  )

  return (
    <KanbanColumnContext.Provider value={{ id, titleId }}>
      <div
        ref={mergedRef}
        role="group"
        aria-labelledby={titleId}
        data-slot="kanban-column"
        data-drop-target={isDropTarget || undefined}
        className={cn(
          "flex min-w-52 flex-1 flex-col gap-2 rounded-xl bg-muted/50 p-2 transition-colors data-drop-target:bg-muted",
          className
        )}
        {...props}
      />
    </KanbanColumnContext.Provider>
  )
}

function KanbanColumnTitle({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const context = React.useContext(KanbanColumnContext)

  return (
    <div
      id={context?.titleId}
      data-slot="kanban-column-title"
      className={cn(
        "flex items-center gap-2 px-1 text-sm font-medium",
        className
      )}
      {...props}
    />
  )
}

function KanbanColumnContent({
  className,
  ...props
}: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="kanban-column-content"
      className={cn("flex min-h-16 flex-col gap-2", className)}
      {...props}
    />
  )
}

function KanbanCard(
  props: Omit<React.ComponentProps<typeof SortableItem>, "group">
) {
  const context = React.useContext(KanbanColumnContext)

  return (
    <SortableItem
      data-slot="kanban-card"
      group={context?.id}
      {...props}
      // The column's radius minus its padding, so corners nest evenly.
      className={cn(
        "rounded-[calc(var(--radius-xl)-(--spacing(2)))]",
        props.className
      )}
    />
  )
}

export {
  Kanban,
  KanbanColumn,
  KanbanColumnTitle,
  KanbanColumnContent,
  KanbanCard,
  type KanbanValue,
}

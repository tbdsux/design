"use client"

import * as React from "react"
import { cn } from "cn"

import { IconPlaceholder } from "@/components/icon-placeholder"

const TreeContext = React.createContext<{
  selected: string | null
  select: (value: string) => void
  focused: string | null
  setFocused: React.Dispatch<React.SetStateAction<string | null>>
} | null>(null)

const TreeLevelContext = React.createContext(0)
const TreeIndexContext = React.createContext(0)

function Tree({
  className,
  value,
  defaultValue = null,
  onValueChange,
  children,
  ...props
}: Omit<React.ComponentProps<"ul">, "defaultValue"> & {
  value?: string | null
  defaultValue?: string | null
  onValueChange?: (value: string) => void
}) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultValue)
  const [focused, setFocused] = React.useState<string | null>(null)
  const selected = value !== undefined ? value : uncontrolled

  function select(next: string) {
    if (value === undefined) setUncontrolled(next)
    onValueChange?.(next)
  }

  return (
    <TreeContext value={{ selected, select, focused, setFocused }}>
      <ul
        role="tree"
        data-slot="tree"
        className={cn("flex w-full flex-col text-sm", className)}
        {...props}
      >
        {/* toArray drops empty children such as a false condition, so the first item is index 0.
            shortcut: items inside a Fragment child share its index; flatten Fragments if that's ever needed. */}
        {React.Children.toArray(children).map((child, index) => (
          <TreeIndexContext
            key={React.isValidElement(child) ? child.key : index}
            value={index}
          >
            {child}
          </TreeIndexContext>
        ))}
      </ul>
    </TreeContext>
  )
}

// The rendered items, in order, skipping ones inside collapsed branches.
function visibleItems(tree: Element) {
  return Array.from(
    tree.querySelectorAll<HTMLElement>("[role=treeitem]")
  ).filter((item) => !item.parentElement?.closest("[role=group][hidden]"))
}

function TreeItem({
  className,
  value,
  label,
  defaultOpen = false,
  children,
  onKeyDown: onKeyDownProp,
  onFocus,
  ...props
}: Omit<React.ComponentProps<"li">, "value"> & {
  value: string
  /** The row's content: text, and an icon if you like. */
  label: React.ReactNode
  defaultOpen?: boolean
}) {
  const tree = React.useContext(TreeContext)
  if (!tree) throw new Error("TreeItem must be used inside Tree")
  const level = React.useContext(TreeLevelContext)
  const index = React.useContext(TreeIndexContext)
  const [open, setOpen] = React.useState(defaultOpen)
  const isBranch = React.Children.count(children) > 0
  const isSelected = tree.selected === value
  // One item is in the Tab order: the last one focused, or the first item.
  const isTabStop =
    tree.focused === null ? level === 0 && index === 0 : tree.focused === value

  // A removed item can't keep the tab stop: hand it back to the first item.
  const { setFocused } = tree
  React.useEffect(
    () => () => setFocused((focused) => (focused === value ? null : focused)),
    [setFocused, value]
  )

  function onKeyDown(event: React.KeyboardEvent<HTMLLIElement>) {
    onKeyDownProp?.(event)
    // The caller can keep a key from us with preventDefault.
    if (event.defaultPrevented) return
    const item = event.currentTarget
    const root = item.closest("[role=tree]")
    if (!root) return
    const items = visibleItems(root)
    const at = items.indexOf(item)
    const focus = (el: Element | null | undefined) =>
      el instanceof HTMLElement && el.focus()

    // Right-to-left, the arrow pointing into the row is ArrowLeft.
    const rtl = getComputedStyle(item).direction === "rtl"
    const key =
      rtl && event.key === "ArrowLeft"
        ? "ArrowRight"
        : rtl && event.key === "ArrowRight"
          ? "ArrowLeft"
          : event.key

    switch (key) {
      case "ArrowDown":
        focus(items[at + 1])
        break
      case "ArrowUp":
        focus(items[at - 1])
        break
      case "Home":
        focus(items[0])
        break
      case "End":
        focus(items[items.length - 1])
        break
      case "ArrowRight":
        if (!isBranch) return
        if (open) focus(item.querySelector("[role=group] > [role=treeitem]"))
        else setOpen(true)
        break
      case "ArrowLeft":
        if (isBranch && open) setOpen(false)
        else focus(item.parentElement?.closest("[role=treeitem]"))
        break
      case "Enter":
      case " ":
        tree!.select(value)
        if (isBranch) setOpen(!open)
        break
      default:
        return
    }
    event.preventDefault()
    // Each item handles its own keys; parent items mustn't handle them again.
    event.stopPropagation()
  }

  return (
    <li
      role="treeitem"
      data-slot="tree-item"
      aria-level={level + 1}
      aria-expanded={isBranch ? open : undefined}
      aria-selected={isSelected}
      tabIndex={isTabStop ? 0 : -1}
      className={cn("outline-none", className)}
      {...props}
      onKeyDown={onKeyDown}
      onFocus={(event) => {
        onFocus?.(event)
        if (event.target === event.currentTarget) tree.setFocused(value)
      }}
    >
      <div
        data-slot="tree-item-row"
        data-selected={isSelected || undefined}
        className="flex h-8 cursor-default items-center gap-1.5 rounded-md pe-2 select-none hover:bg-muted data-selected:bg-accent data-selected:text-accent-foreground [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground [:focus-visible>&]:ring-3 [:focus-visible>&]:ring-ring/50"
        style={{ paddingInlineStart: `calc(${level} * 1.25rem + 0.375rem)` }}
        onClick={() => {
          tree.select(value)
          if (isBranch) setOpen(!open)
        }}
      >
        {isBranch ? (
          <IconPlaceholder
            lucide="ChevronRightIcon"
            tabler="IconChevronRight"
            hugeicons="ArrowRight01Icon"
            phosphor="CaretRightIcon"
            remixicon="RiArrowRightSLine"
            aria-hidden="true"
            className={cn(
              "transition-transform",
              open ? "rotate-90" : "rtl:rotate-180"
            )}
          />
        ) : (
          <span className="size-4 shrink-0" />
        )}
        {label}
      </div>
      {isBranch && (
        <ul role="group" data-slot="tree-group" hidden={!open}>
          <TreeLevelContext value={level + 1}>{children}</TreeLevelContext>
        </ul>
      )}
    </li>
  )
}

export { Tree, TreeItem }

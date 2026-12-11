"use client"

import * as React from "react"
import { cn } from "cn"
import {
  EmojiPicker as EmojiPickerPrimitive,
  type EmojiPickerListCategoryHeaderProps,
  type EmojiPickerListEmojiProps,
  type EmojiPickerListRowProps,
} from "frimousse"

import { IconPlaceholder } from "@/components/icon-placeholder"
import { Spinner } from "@/registry/default/ui/spinner"

function EmojiPicker({
  className,
  ...props
}: React.ComponentProps<typeof EmojiPickerPrimitive.Root>) {
  return (
    <EmojiPickerPrimitive.Root
      data-slot="emoji-picker"
      className={cn(
        "isolate flex h-80 w-fit flex-col overflow-hidden rounded-lg bg-popover text-popover-foreground",
        className
      )}
      {...props}
    />
  )
}

function EmojiPickerSearch({
  className,
  ...props
}: React.ComponentProps<typeof EmojiPickerPrimitive.Search>) {
  return (
    <div
      data-slot="emoji-picker-search"
      className="flex h-9 shrink-0 items-center gap-2 border-b px-3 text-muted-foreground [&>svg]:size-4"
    >
      <IconPlaceholder
        lucide="SearchIcon"
        tabler="IconSearch"
        hugeicons="Search01Icon"
        phosphor="MagnifyingGlassIcon"
        remixicon="RiSearchLine"
        aria-hidden="true"
      />
      <EmojiPickerPrimitive.Search
        aria-label="Search emoji"
        placeholder="Search emoji…"
        className={cn(
          "h-full w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground",
          className
        )}
        {...props}
      />
    </div>
  )
}

function EmojiPickerRow({ className, ...props }: EmojiPickerListRowProps) {
  return <div className={cn("scroll-my-1 px-1", className)} {...props} />
}

function EmojiPickerEmoji({
  emoji,
  className,
  ...props
}: EmojiPickerListEmojiProps) {
  return (
    <button
      type="button"
      data-slot="emoji-picker-emoji"
      className={cn(
        "flex size-8 items-center justify-center rounded-md text-lg data-active:bg-accent",
        className
      )}
      {...props}
    >
      {emoji.emoji}
    </button>
  )
}

function EmojiPickerCategoryHeader({
  category,
  className,
  ...props
}: EmojiPickerListCategoryHeaderProps) {
  return (
    <div
      className={cn(
        "bg-popover px-3 pt-3 pb-1.5 text-xs font-medium text-muted-foreground",
        className
      )}
      {...props}
    >
      {category.label}
    </div>
  )
}

function EmojiPickerContent({
  className,
  ...props
}: React.ComponentProps<typeof EmojiPickerPrimitive.Viewport>) {
  return (
    <EmojiPickerPrimitive.Viewport
      data-slot="emoji-picker-content"
      className={cn("relative flex-1 outline-none", className)}
      {...props}
    >
      <EmojiPickerPrimitive.Loading className="absolute inset-0 flex items-center justify-center text-muted-foreground">
        <Spinner aria-label="Loading emoji" />
      </EmojiPickerPrimitive.Loading>
      <EmojiPickerPrimitive.Empty className="absolute inset-0 flex items-center justify-center text-sm text-muted-foreground">
        No emoji found.
      </EmojiPickerPrimitive.Empty>
      <EmojiPickerPrimitive.List
        className="pb-1 select-none"
        components={{
          Row: EmojiPickerRow,
          Emoji: EmojiPickerEmoji,
          CategoryHeader: EmojiPickerCategoryHeader,
        }}
      />
    </EmojiPickerPrimitive.Viewport>
  )
}

// Shows the emoji under the pointer or keyboard focus, and the skin tone button.
function EmojiPickerFooter({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="emoji-picker-footer"
      className={cn(
        "flex w-full max-w-(--frimousse-list-width) min-w-0 shrink-0 items-center gap-1 border-t p-2",
        className
      )}
      {...props}
    >
      <EmojiPickerPrimitive.ActiveEmoji>
        {({ emoji }) =>
          emoji ? (
            <>
              <span className="flex size-7 items-center justify-center text-lg">
                {emoji.emoji}
              </span>
              <span className="truncate text-xs text-muted-foreground">
                {emoji.label}
              </span>
            </>
          ) : (
            <span className="ms-1.5 flex h-7 items-center truncate text-xs text-muted-foreground">
              Select an emoji…
            </span>
          )
        }
      </EmojiPickerPrimitive.ActiveEmoji>
      <EmojiPickerPrimitive.SkinToneSelector className="ms-auto flex size-7 shrink-0 items-center justify-center rounded-md text-lg hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none" />
    </div>
  )
}

export { EmojiPicker, EmojiPickerSearch, EmojiPickerContent, EmojiPickerFooter }

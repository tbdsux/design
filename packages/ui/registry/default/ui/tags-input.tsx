"use client"

import * as React from "react"
import { cn } from "cn"

import { IconPlaceholder } from "@/components/icon-placeholder"
import { Button } from "@/registry/default/ui/button"

function TagsInput({
  className,
  value,
  defaultValue = [],
  onValueChange,
  name,
  disabled,
  placeholder,
  onKeyDown,
  onBlur,
  ...props
}: Omit<
  React.ComponentProps<"input">,
  "value" | "defaultValue" | "onChange"
> & {
  value?: string[]
  defaultValue?: string[]
  onValueChange?: (value: string[]) => void
}) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultValue)
  const [draft, setDraft] = React.useState("")
  const tags = value ?? uncontrolled

  function update(next: string[]) {
    if (value === undefined) setUncontrolled(next)
    onValueChange?.(next)
  }

  // Adds each new, non-empty tag once.
  function add(texts: string[]) {
    const next = [...tags]
    for (const text of texts.map((t) => t.trim())) {
      if (text && !next.includes(text)) next.push(text)
    }
    if (next.length !== tags.length) update(next)
  }

  return (
    <div
      data-slot="tags-input"
      data-disabled={disabled || undefined}
      className={cn(
        "flex min-h-8 w-full flex-wrap items-center gap-1 rounded-lg border border-input bg-transparent px-1 py-1 text-sm transition-colors focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50 has-aria-invalid:border-destructive has-aria-invalid:ring-3 has-aria-invalid:ring-destructive/20 dark:bg-input/30 dark:has-aria-invalid:border-destructive/50 dark:has-aria-invalid:ring-destructive/40 data-disabled:cursor-not-allowed data-disabled:bg-input/50 data-disabled:opacity-50 dark:data-disabled:bg-input/80",
        className
      )}
    >
      {tags.map((tag) => (
        <span
          key={tag}
          data-slot="tags-input-tag"
          className="flex h-[calc(--spacing(5.25))] items-center gap-1 rounded-sm bg-muted ps-1.5 text-xs font-medium whitespace-nowrap text-foreground"
        >
          {tag}
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label={`Remove ${tag}`}
            disabled={disabled}
            className="-ms-1 opacity-50 hover:opacity-100"
            onClick={() => update(tags.filter((t) => t !== tag))}
          >
            <IconPlaceholder
              lucide="XIcon"
              tabler="IconX"
              hugeicons="Cancel01Icon"
              phosphor="XIcon"
              remixicon="RiCloseLine"
              aria-hidden="true"
            />
          </Button>
          {name && (
            <input type="hidden" name={name} value={tag} disabled={disabled} />
          )}
        </span>
      ))}
      <input
        data-slot="tags-input-input"
        value={draft}
        disabled={disabled}
        placeholder={tags.length ? undefined : placeholder}
        className="h-6 min-w-16 flex-1 bg-transparent px-1.5 outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed"
        {...props}
        onChange={(event) => {
          // A comma ends a tag, so typing or pasting "a, b, c" adds three.
          const parts = event.target.value.split(",")
          setDraft(parts.pop() ?? "")
          add(parts)
        }}
        onKeyDown={(event) => {
          onKeyDown?.(event)
          // The caller can keep a key from us with preventDefault.
          if (event.defaultPrevented) return
          // Key code 229 is an IME's Enter in Safari, which says it isn't composing.
          if (
            event.key === "Enter" &&
            !event.nativeEvent.isComposing &&
            event.keyCode !== 229
          ) {
            if (draft.trim()) event.preventDefault()
            add([draft])
            setDraft("")
          } else if (event.key === "Backspace" && !draft && tags.length) {
            update(tags.slice(0, -1))
          }
        }}
        onBlur={(event) => {
          add([draft])
          setDraft("")
          onBlur?.(event)
        }}
      />
    </div>
  )
}

export { TagsInput }

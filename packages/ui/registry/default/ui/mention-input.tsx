"use client"

import * as React from "react"

import { useControllableState } from "@/registry/default/hooks/use-controllable-state"
import { Textarea } from "@/registry/default/ui/textarea"

type MentionItem = {
  /** Inserted after the trigger, such as "ada" for "@ada". */
  value: string
  /** Shown next to the value and searched, such as a full name. */
  label?: string
}

type Match = { trigger: string; query: string; start: number }

// The word before the caret, if it starts with a trigger. A trigger only counts at
// the start or after a space, so "a@b.com" and "and/or" don't open the list.
function findMatch(
  text: string,
  caret: number,
  triggers: Record<string, MentionItem[]>
): Match | null {
  const word = text.slice(0, caret).split(/\s/).pop() ?? ""
  if (!word || !Object.hasOwn(triggers, word[0])) return null
  return { trigger: word[0], query: word.slice(1), start: caret - word.length }
}

function MentionInput({
  className,
  triggers,
  value,
  defaultValue = "",
  onValueChange,
  onKeyDown,
  onBlur,
  onSelect,
  ...props
}: Omit<
  React.ComponentProps<"textarea">,
  "value" | "defaultValue" | "onChange"
> & {
  /** Each key is a one-character trigger, such as "@" or "/", and its suggestions. */
  triggers: Record<string, MentionItem[]>
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
}) {
  const [text, setText] = useControllableState({
    value,
    defaultValue,
    onChange: onValueChange,
  })
  const [match, setMatch] = React.useState<Match | null>(null)
  const [active, setActive] = React.useState(0)
  const listId = React.useId()
  const listRef = React.useRef<HTMLDivElement>(null)

  const query = match?.query.toLowerCase() ?? ""
  const items = match
    ? (triggers[match.trigger] ?? []).filter((item) =>
        [item.value, item.label].some((t) => t?.toLowerCase().includes(query))
      )
    : []
  const open = items.length > 0
  const highlighted = Math.min(active, items.length - 1)

  React.useEffect(() => {
    listRef.current
      ?.querySelector("[aria-selected=true]")
      ?.scrollIntoView({ block: "nearest" })
  }, [highlighted, open])

  function update(element: HTMLTextAreaElement) {
    // setRangeText ignores readonly, so a read-only field never offers suggestions.
    const next = element.readOnly
      ? null
      : findMatch(element.value, element.selectionStart, triggers)
    if (
      next?.start !== match?.start ||
      next?.query !== match?.query ||
      next?.trigger !== match?.trigger
    ) {
      setMatch(next)
      setActive(0)
    }
  }

  function pick(element: HTMLTextAreaElement, item: MentionItem) {
    if (!match) return
    // Replaces the whole word, so picking with the caret mid-word leaves no tail.
    const caret = element.selectionStart
    const end = caret + /^\S*/.exec(element.value.slice(caret))![0].length
    // shortcut: setRangeText skips the browser's undo stack; use
    // execCommand("insertText") if Ctrl+Z after a pick matters.
    element.setRangeText(
      `${match.trigger}${item.value} `,
      match.start,
      end,
      "end"
    )
    setText(element.value)
    setMatch(null)
  }

  return (
    <div data-slot="mention-input" className="relative w-full">
      <Textarea
        value={text}
        aria-autocomplete="list"
        aria-controls={open ? listId : undefined}
        aria-activedescendant={open ? `${listId}-${highlighted}` : undefined}
        className={className}
        {...props}
        onChange={(event) => {
          setText(event.target.value)
          update(event.target)
        }}
        onSelect={(event) => {
          onSelect?.(event)
          update(event.currentTarget)
        }}
        onBlur={(event) => {
          setMatch(null)
          onBlur?.(event)
        }}
        onKeyDown={(event) => {
          // Runs first and calls preventDefault, so a handler that sends on Enter
          // can check event.defaultPrevented and leave Enter to the list.
          // Key code 229 is an IME's Enter in Safari, which says it isn't composing.
          if (open && !event.nativeEvent.isComposing && event.keyCode !== 229) {
            const step =
              event.key === "ArrowDown" ? 1 : event.key === "ArrowUp" ? -1 : 0
            if (step) {
              event.preventDefault()
              setActive((highlighted + step + items.length) % items.length)
            } else if (
              event.key === "Enter" ||
              (event.key === "Tab" && !event.shiftKey)
            ) {
              event.preventDefault()
              pick(event.currentTarget, items[highlighted])
            } else if (event.key === "Escape") {
              // Base UI closes an enclosing dialog on Escape even when prevented,
              // from a document listener that React's own may share.
              event.preventDefault()
              event.stopPropagation()
              event.nativeEvent.stopImmediatePropagation()
              setMatch(null)
            }
          }
          onKeyDown?.(event)
        }}
      />
      {/* shortcut: the list opens below the textarea, not at the caret; anchor it
          to the caret if a tall textarea needs it. */}
      {open && (
        <div
          ref={listRef}
          id={listId}
          role="listbox"
          aria-label="Suggestions"
          data-slot="mention-input-list"
          // Keeps focus, and the caret, in the textarea, even on the scrollbar.
          onMouseDown={(event) => event.preventDefault()}
          className="absolute inset-x-0 top-full z-50 mt-1 max-h-60 overflow-y-auto rounded-lg bg-popover p-1 text-sm text-popover-foreground shadow-md ring-1 ring-foreground/10"
        >
          {items.map((item, index) => (
            <div
              key={item.value}
              id={`${listId}-${index}`}
              role="option"
              aria-selected={index === highlighted}
              data-slot="mention-input-item"
              className="flex cursor-default items-center gap-2 rounded-md px-2 py-1.5 aria-selected:bg-accent aria-selected:text-accent-foreground"
              onMouseMove={() => setActive(index)}
              // The list comes right after the textarea.
              onClick={() =>
                pick(
                  listRef.current!
                    .previousElementSibling as HTMLTextAreaElement,
                  item
                )
              }
            >
              <span className="font-medium">
                {match!.trigger}
                {item.value}
              </span>
              {item.label && (
                <span className="truncate text-muted-foreground">
                  {item.label}
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export { MentionInput, type MentionItem }

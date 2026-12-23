"use client"

import * as React from "react"
import { cn } from "cn"

import { IconPlaceholder } from "@/components/icon-placeholder"
import {
  InputGroup,
  InputGroupButton,
  InputGroupTextarea,
} from "@/registry/default/ui/input-group"
import { Spinner } from "@/registry/default/ui/spinner"

function PromptInput({ children, ...props }: React.ComponentProps<"form">) {
  return (
    <form data-slot="prompt-input" {...props}>
      {/* InputGroup rings its own controls; this adds Prompt Editor's contenteditable. */}
      <InputGroup className="rounded-xl has-[[contenteditable]:focus-visible]:border-ring has-[[contenteditable]:focus-visible]:ring-3 has-[[contenteditable]:focus-visible]:ring-ring/50">
        {children}
      </InputGroup>
    </form>
  )
}

function PromptInputTextarea({
  className,
  onKeyDown,
  ...props
}: React.ComponentProps<"textarea">) {
  return (
    <InputGroupTextarea
      name="message"
      className={cn("max-h-48 min-h-12 px-3 py-2.5", className)}
      onKeyDown={(event) => {
        onKeyDown?.(event)
        // Shift+Enter adds a line. While an IME picks a word, Enter is left to it; Safari says
        // that Enter isn't composing, but gives it key code 229.
        if (
          event.defaultPrevented ||
          event.key !== "Enter" ||
          event.shiftKey ||
          event.nativeEvent.isComposing ||
          event.keyCode === 229
        ) {
          return
        }
        event.preventDefault()
        event.currentTarget.form?.requestSubmit()
      }}
      {...props}
    />
  )
}

function PromptInputSubmit({
  className,
  children,
  status = "ready",
  onStop,
  onClick,
  ...props
}: React.ComponentProps<typeof InputGroupButton> & {
  /** Matches the AI SDK's useChat status. */
  status?: "ready" | "submitted" | "streaming" | "error"
  onStop?: () => void
}) {
  const busy = status === "submitted" || status === "streaming"

  return (
    <InputGroupButton
      data-slot="prompt-input-submit"
      data-status={status}
      type={busy ? "button" : "submit"}
      variant="default"
      size="icon-sm"
      aria-label={busy ? "Stop" : "Send"}
      onClick={busy ? onStop : onClick}
      className={cn("ms-auto rounded-full", className)}
      {...props}
    >
      {children ??
        (status === "submitted" ? (
          <Spinner aria-hidden="true" />
        ) : status === "streaming" ? (
          <IconPlaceholder
            lucide="SquareIcon"
            tabler="IconPlayerStopFilled"
            hugeicons="StopIcon"
            phosphor="StopIcon"
            remixicon="RiStopFill"
            aria-hidden="true"
            className="fill-current"
          />
        ) : (
          <IconPlaceholder
            lucide="ArrowUpIcon"
            tabler="IconArrowUp"
            hugeicons="ArrowUp02Icon"
            phosphor="ArrowUpIcon"
            remixicon="RiArrowUpLine"
            aria-hidden="true"
          />
        ))}
    </InputGroupButton>
  )
}

export { PromptInput, PromptInputTextarea, PromptInputSubmit }

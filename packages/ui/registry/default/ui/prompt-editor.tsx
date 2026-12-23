"use client"

import * as React from "react"
import { createInputHistory } from "@ui-sdk/core"
import {
  createTokenInputController,
  fromText,
  toLabel,
  TokenInput,
  TokenInputEditor,
  TokenInputToken,
  TokenInputTokenRemove,
  toText,
  type Token,
  type TokenInputController,
  type TokenInputProps,
  type TokenInputValue,
} from "@ui-sdk/react/token-input"
import {
  TriggerMenu,
  TriggerMenuContent,
  TriggerMenuHint,
  TriggerMenuList,
  TriggerMenuStatus,
  type TriggerDefinition,
} from "@ui-sdk/react/trigger-menu"
import { cn } from "cn"

import { IconPlaceholder } from "@/components/icon-placeholder"

// Whether the caret is on the first or last line, so an arrow key can't move it further.
function atEdge(controller: TokenInputController, direction: "up" | "down") {
  const { editor } = controller
  const caret = editor.selection()
  if (!caret || caret.start !== caret.end) return false
  // A token counts as one character.
  const length = controller
    .getValue()
    .reduce(
      (sum, part) => sum + (typeof part === "string" ? part.length : 1),
      0
    )
  const edge = direction === "up" ? 0 : length
  if (caret.start === edge) return true
  const from = editor.rectAt(caret.start)
  const to = editor.rectAt(edge)
  // A token's box starts a little above or below the text beside it.
  return !!from && !!to && Math.abs(from.y - to.y) < from.height / 2
}

function PromptEditor({
  className,
  triggers = [],
  history = [],
  controller,
  value,
  defaultValue,
  onValueChange,
  codec,
  name = "message",
  disabled,
  readOnly,
  required,
  submitShortcut,
  renderToken = (token) => <PromptEditorToken>{token.label}</PromptEditorToken>,
  onKeyDown,
  ...props
}: Omit<React.ComponentProps<typeof TokenInputEditor>, "defaultValue"> &
  Pick<
    TokenInputProps,
    | "controller"
    | "value"
    | "defaultValue"
    | "onValueChange"
    | "codec"
    | "name"
    | "disabled"
    | "readOnly"
    | "required"
    | "submitShortcut"
    | "renderToken"
  > & {
    /** What typing a character such as "@" or "/" suggests. */
    triggers?: TriggerDefinition[]
    /** Messages sent before, as text, oldest first. ArrowUp brings them back. */
    history?: string[]
  }) {
  const [ownController] = React.useState(createTokenInputController)
  const editor = controller ?? ownController
  const recall = React.useRef<ReturnType<
    typeof createInputHistory<string | TokenInputValue>
  > | null>(null)
  const latest = React.useRef({ editor, history, codec })
  React.useEffect(() => {
    latest.current = { editor, history, codec }
  })

  return (
    <TokenInput
      controller={editor}
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange}
      codec={codec}
      name={name}
      disabled={disabled}
      readOnly={readOnly}
      required={required}
      submitShortcut={submitShortcut}
      renderToken={renderToken}
    >
      <TokenInputEditor
        // The placeholder floats with no width of its own, so the caret starts on top of it
        // and the box still grows when it wraps.
        className={cn(
          "relative max-h-48 min-h-12 w-full overflow-y-auto px-3 py-2.5 text-base outline-none data-empty:before:pointer-events-none data-empty:before:float-start data-empty:before:me-[-100%] data-empty:before:w-full data-empty:before:text-muted-foreground data-empty:before:content-[attr(aria-placeholder)] md:text-sm data-disabled:cursor-not-allowed",
          className
        )}
        onKeyDown={(event) => {
          onKeyDown?.(event)
          // Reads the latest props, since it outlives the render that makes it.
          recall.current ??= createInputHistory<string | TokenInputValue>({
            entries: () => latest.current.history,
            read: () => latest.current.editor.getValue(),
            write: (entry) => {
              const { editor, codec } = latest.current
              editor.setValue(
                typeof entry === "string" ? fromText(entry, codec) : entry
              )
              editor.focus({ at: "end" })
            },
            atEdge: (direction) => atEdge(latest.current.editor, direction),
          })
          recall.current.keydown(event.nativeEvent)
        }}
        {...props}
      />
      {triggers.length > 0 && (
        <TriggerMenu triggers={triggers}>
          <TriggerMenuStatus className="sr-only" />
          <TriggerMenuHint className="text-muted-foreground" />
          <TriggerMenuContent
            sideOffset={6}
            className={cn(
              "max-h-60 min-w-48 origin-(--transform-origin) overflow-y-auto rounded-lg bg-popover p-1 text-sm text-popover-foreground shadow-md ring-1 ring-foreground/10 transition-[opacity,scale] duration-100 data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0 motion-reduce:transition-none",
              "**:data-[slot=trigger-menu-item]:cursor-default **:data-[slot=trigger-menu-item]:rounded-md **:data-[slot=trigger-menu-item]:px-2 **:data-[slot=trigger-menu-item]:py-1.5 **:data-[slot=trigger-menu-item]:data-highlighted:bg-accent **:data-[slot=trigger-menu-item]:data-highlighted:text-accent-foreground **:data-[slot=trigger-menu-item]:data-disabled:opacity-50",
              "**:data-[slot=trigger-menu-group-label]:px-2 **:data-[slot=trigger-menu-group-label]:py-1.5 **:data-[slot=trigger-menu-group-label]:text-xs **:data-[slot=trigger-menu-group-label]:text-muted-foreground"
            )}
          >
            <TriggerMenuList />
          </TriggerMenuContent>
        </TriggerMenu>
      )}
    </TokenInput>
  )
}

function PromptEditorToken({
  className,
  children,
  ...props
}: Omit<React.ComponentProps<typeof TokenInputToken>, "children"> & {
  children?: React.ReactNode
}) {
  return (
    <TokenInputToken
      className={cn(
        "inline-flex h-5.5 items-center gap-1 rounded-md bg-muted px-1.5 align-middle text-[0.8125rem] leading-none font-medium whitespace-nowrap data-pending:opacity-60 dark:bg-input data-selected:bg-primary data-selected:text-primary-foreground [&_svg]:pointer-events-none [&_svg]:size-3 [&_svg]:shrink-0",
        className
      )}
      {...props}
    >
      {children}
      <TokenInputTokenRemove className="relative -me-0.5 cursor-pointer opacity-60 after:absolute after:-inset-1.5 hover:opacity-100 data-readonly:hidden data-disabled:hidden">
        <IconPlaceholder
          lucide="XIcon"
          tabler="IconX"
          hugeicons="Cancel01Icon"
          phosphor="XIcon"
          remixicon="RiCloseLine"
          aria-hidden="true"
        />
      </TokenInputTokenRemove>
    </TokenInputToken>
  )
}

export {
  PromptEditor,
  PromptEditorToken,
  createTokenInputController,
  fromText,
  toLabel,
  toText,
  type Token,
  type TokenInputValue,
  type TriggerDefinition,
}

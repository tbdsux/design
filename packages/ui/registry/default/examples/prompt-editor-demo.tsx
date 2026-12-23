"use client"

import * as React from "react"

import { InputGroupAddon } from "@/registry/default/ui/input-group"
import {
  createTokenInputController,
  PromptEditor,
} from "@/registry/default/ui/prompt-editor"
import {
  PromptInput,
  PromptInputSubmit,
} from "@/registry/default/ui/prompt-input"

const triggers = [
  {
    char: "@",
    type: "file",
    items: [
      { value: "src/app.tsx", label: "app.tsx" },
      { value: "src/routes.ts", label: "routes.ts" },
      { value: "src/styles.css", label: "styles.css" },
      { value: "package.json", label: "package.json" },
    ],
  },
  {
    char: "/",
    boundary: "start" as const,
    type: "command",
    items: [
      { value: "explain", label: "explain" },
      { value: "review", label: "review" },
      { value: "test", label: "test" },
    ],
  },
]

export default function PromptEditorDemo() {
  const [editor] = React.useState(createTokenInputController)
  const [sent, setSent] = React.useState<string[]>([])

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <PromptInput
        onSubmit={(event) => {
          event.preventDefault()
          const message = editor.getText()
          if (!message.trim()) return
          setSent([...sent, message])
          editor.clear()
        }}
      >
        <PromptEditor
          controller={editor}
          triggers={triggers}
          history={sent}
          placeholder="Type @ for a file or / for a command"
          aria-label="Message"
        />
        <InputGroupAddon align="block-end">
          <PromptInputSubmit />
        </InputGroupAddon>
      </PromptInput>
      {sent.length > 0 && (
        <p
          aria-live="polite"
          className="px-3 font-mono text-xs wrap-anywhere text-muted-foreground"
        >
          Sent: {sent.at(-1)}
        </p>
      )}
    </div>
  )
}

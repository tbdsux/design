"use client"

import * as React from "react"

import { Button } from "@/registry/default/ui/button"
import { InputGroupAddon } from "@/registry/default/ui/input-group"
import {
  PromptInput,
  PromptInputSubmit,
  PromptInputTextarea,
} from "@/registry/default/ui/prompt-input"

const suggestions = [
  "Summarize this thread",
  "Draft a reply",
  "List the action items",
  "Translate to Spanish",
]

export default function PromptInputSuggestions() {
  const [value, setValue] = React.useState("")
  const textarea = React.useRef<HTMLTextAreaElement>(null)

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <div className="flex flex-wrap gap-2">
        {suggestions.map((suggestion) => (
          <Button
            key={suggestion}
            variant="outline"
            size="sm"
            className="rounded-full"
            onClick={() => {
              setValue(suggestion)
              textarea.current?.focus()
            }}
          >
            {suggestion}
          </Button>
        ))}
      </div>
      <PromptInput
        onSubmit={(event) => {
          event.preventDefault()
          setValue("")
        }}
      >
        <PromptInputTextarea
          ref={textarea}
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Ask about this thread"
          aria-label="Message"
        />
        <InputGroupAddon align="block-end">
          <PromptInputSubmit disabled={!value.trim()} />
        </InputGroupAddon>
      </PromptInput>
    </div>
  )
}

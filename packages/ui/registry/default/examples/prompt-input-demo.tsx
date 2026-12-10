"use client"

import * as React from "react"

import { IconPlaceholder } from "@/components/icon-placeholder"
import {
  InputGroupAddon,
  InputGroupButton,
} from "@/registry/default/ui/input-group"
import {
  PromptInput,
  PromptInputSubmit,
  PromptInputTextarea,
} from "@/registry/default/ui/prompt-input"

type Status = "ready" | "submitted" | "streaming"

export default function PromptInputDemo() {
  const [value, setValue] = React.useState("")
  const [status, setStatus] = React.useState<Status>("ready")
  const timers = React.useRef<ReturnType<typeof setTimeout>[]>([])

  // Stands in for sending the message and streaming the reply.
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!value.trim() || status !== "ready") return
    setValue("")
    setStatus("submitted")
    timers.current = [
      setTimeout(() => setStatus("streaming"), 1000),
      setTimeout(() => setStatus("ready"), 4000),
    ]
  }

  function handleStop() {
    timers.current.forEach(clearTimeout)
    setStatus("ready")
  }

  return (
    <PromptInput onSubmit={handleSubmit} className="w-full max-w-md">
      <PromptInputTextarea
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Ask anything"
        aria-label="Message"
      />
      <InputGroupAddon align="block-end">
        <InputGroupButton
          variant="outline"
          size="icon-sm"
          className="rounded-full"
          aria-label="Add files"
        >
          <IconPlaceholder
            lucide="PlusIcon"
            tabler="IconPlus"
            hugeicons="PlusSignIcon"
            phosphor="PlusIcon"
            remixicon="RiAddLine"
            aria-hidden="true"
          />
        </InputGroupButton>
        <PromptInputSubmit
          status={status}
          onStop={handleStop}
          disabled={status === "ready" && !value.trim()}
        />
      </InputGroupAddon>
    </PromptInput>
  )
}

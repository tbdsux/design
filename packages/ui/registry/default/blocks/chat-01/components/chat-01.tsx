"use client"

import { useEffect, useRef, useState, type FormEvent } from "react"

import { IconPlaceholder } from "@/components/icon-placeholder"
import { Bubble, BubbleContent } from "@/registry/default/ui/bubble"
import { Button } from "@/registry/default/ui/button"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/registry/default/ui/empty"
import { InputGroupAddon } from "@/registry/default/ui/input-group"
import { Message, MessageContent } from "@/registry/default/ui/message"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/registry/default/ui/message-scroller"
import {
  PromptInput,
  PromptInputSubmit,
  PromptInputTextarea,
} from "@/registry/default/ui/prompt-input"

type ChatMessage = { id: string; role: "user" | "assistant"; text: string }
type Status = "ready" | "submitted" | "streaming"

const suggestions = [
  "Summarize last week's sales",
  "Which customers churned in November?",
  "Draft a release note for 2.4",
]

// Stands in for your model. Swap the timers for useChat from the AI SDK, or your own stream.
const reply =
  "Here's the short version: revenue grew 20% week over week, driven mostly by annual plans. Three accounts downgraded, all on the Starter plan. Want me to break it down by region?"

export function Chat01() {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [draft, setDraft] = useState("")
  const [status, setStatus] = useState<Status>("ready")
  const timer = useRef<ReturnType<typeof setInterval>>(undefined)

  useEffect(() => () => clearInterval(timer.current), [])

  function send(text: string) {
    if (!text.trim() || status !== "ready") return
    // Messages are only ever appended, so the count is a unique id.
    const id = String(messages.length)
    setMessages((current) => [
      ...current,
      { id: `${id}-user`, role: "user", text },
      { id: `${id}-assistant`, role: "assistant", text: "" },
    ])
    setDraft("")
    setStatus("submitted")

    const words = reply.split(" ")
    let count = 0
    timer.current = setInterval(() => {
      count++
      setStatus("streaming")
      setMessages((current) =>
        current.map((message) =>
          message.id === `${id}-assistant`
            ? { ...message, text: words.slice(0, count).join(" ") }
            : message
        )
      )
      if (count >= words.length) {
        clearInterval(timer.current)
        setStatus("ready")
      }
    }, 60)
  }

  function stop() {
    clearInterval(timer.current)
    setStatus("ready")
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    send(draft)
  }

  return (
    <div className="flex h-128 w-full max-w-lg flex-col overflow-hidden rounded-xl border bg-card">
      {messages.length === 0 ? (
        <Empty className="flex-1">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <IconPlaceholder
                lucide="SparklesIcon"
                tabler="IconSparkles"
                hugeicons="SparklesIcon"
                phosphor="SparkleIcon"
                remixicon="RiSparklingLine"
                aria-hidden="true"
              />
            </EmptyMedia>
            <EmptyTitle>How can I help?</EmptyTitle>
            <EmptyDescription>
              Ask about your data, or start from a suggestion.
            </EmptyDescription>
          </EmptyHeader>
          <div className="flex flex-wrap justify-center gap-2">
            {suggestions.map((suggestion) => (
              <Button
                key={suggestion}
                variant="outline"
                size="sm"
                className="rounded-full"
                onClick={() => send(suggestion)}
              >
                {suggestion}
              </Button>
            ))}
          </div>
        </Empty>
      ) : (
        <MessageScrollerProvider autoScroll>
          <MessageScroller className="flex-1">
            <MessageScrollerViewport aria-label="Conversation">
              <MessageScrollerContent className="gap-4 p-4">
                {messages.map((message) => (
                  <MessageScrollerItem
                    key={message.id}
                    messageId={message.id}
                    scrollAnchor={message.role === "user"}
                  >
                    <Message align={message.role === "user" ? "end" : "start"}>
                      <MessageContent>
                        <Bubble
                          variant={
                            message.role === "user" ? "default" : "ghost"
                          }
                        >
                          <BubbleContent>{message.text || "…"}</BubbleContent>
                        </Bubble>
                      </MessageContent>
                    </Message>
                  </MessageScrollerItem>
                ))}
              </MessageScrollerContent>
            </MessageScrollerViewport>
            <MessageScrollerButton />
          </MessageScroller>
        </MessageScrollerProvider>
      )}
      <div className="p-3">
        <PromptInput onSubmit={submit}>
          <PromptInputTextarea
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="Ask anything"
            aria-label="Message"
          />
          <InputGroupAddon align="block-end">
            <PromptInputSubmit
              status={status}
              onStop={stop}
              disabled={status === "ready" && !draft.trim()}
            />
          </InputGroupAddon>
        </PromptInput>
      </div>
    </div>
  )
}

"use client"

import * as React from "react"

import { IconPlaceholder } from "@/components/icon-placeholder"
import { Bubble, BubbleContent } from "@/registry/default/ui/bubble"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/registry/default/ui/input-group"
import { Message, MessageContent } from "@/registry/default/ui/message"
import {
  MessageScroller,
  MessageScrollerButton,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerProvider,
  MessageScrollerViewport,
} from "@/registry/default/ui/message-scroller"

type ChatMessage = { id: string; role: "user" | "assistant"; text: string }

const reply =
  "Wrap the list in MessageScroller. While you're at the bottom, the viewport follows new text as it streams in. Scroll up to read something earlier and it stops following, so your place is kept. The button at the bottom takes you back to the newest message."

const initialMessages: ChatMessage[] = Array.from({ length: 8 }, (_, i) => ({
  id: `m${i}`,
  role: i % 2 === 0 ? "user" : "assistant",
  text:
    i % 2 === 0
      ? `Question ${i / 2 + 1}: how should the chat behave while a reply streams?`
      : "It should follow the new text, unless you've scrolled up to read.",
}))

export default function MessageScrollerDemo() {
  const [messages, setMessages] = React.useState(initialMessages)
  const [draft, setDraft] = React.useState("")
  const timer = React.useRef<ReturnType<typeof setInterval>>(undefined)

  React.useEffect(() => () => clearInterval(timer.current), [])

  function send(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!draft.trim()) return
    const id = String(Date.now())
    setMessages((current) => [
      ...current,
      { id: `${id}-user`, role: "user", text: draft },
      { id: `${id}-assistant`, role: "assistant", text: "" },
    ])
    setDraft("")

    // Streams the canned reply one word at a time.
    const words = reply.split(" ")
    let count = 0
    clearInterval(timer.current)
    timer.current = setInterval(() => {
      count++
      setMessages((current) =>
        current.map((message) =>
          message.id === `${id}-assistant`
            ? { ...message, text: words.slice(0, count).join(" ") }
            : message
        )
      )
      if (count >= words.length) clearInterval(timer.current)
    }, 60)
  }

  return (
    <div className="flex h-112 w-full max-w-md flex-col overflow-hidden rounded-xl border">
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
                        variant={message.role === "user" ? "default" : "ghost"}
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
      <form onSubmit={send} className="border-t p-3">
        <InputGroup>
          <InputGroupInput
            aria-label="Message"
            placeholder="Send a message…"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
          />
          <InputGroupAddon align="inline-end">
            <InputGroupButton
              type="submit"
              variant="default"
              size="icon-xs"
              aria-label="Send"
              disabled={!draft.trim()}
            >
              <IconPlaceholder
                lucide="ArrowUpIcon"
                tabler="IconArrowUp"
                hugeicons="ArrowUp02Icon"
                phosphor="ArrowUpIcon"
                remixicon="RiArrowUpLine"
                aria-hidden="true"
              />
            </InputGroupButton>
          </InputGroupAddon>
        </InputGroup>
      </form>
    </div>
  )
}

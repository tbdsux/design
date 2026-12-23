"use client"

import {
  createContext,
  use,
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentProps,
  type FormEvent,
} from "react"

import { IconPlaceholder } from "@/components/icon-placeholder"
import { Bubble, BubbleContent } from "@/registry/default/ui/bubble"
import { Button } from "@/registry/default/ui/button"
import {
  Citation,
  CitationContent,
  CitationSource,
  CitationTitle,
  CitationTrigger,
} from "@/registry/default/ui/citation"
import { CodeBlock, CodeBlockContent } from "@/registry/default/ui/code-block"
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
  createTokenInputController,
  fromText,
  PromptEditor,
  type TriggerDefinition,
} from "@/registry/default/ui/prompt-editor"
import {
  PromptInput,
  PromptInputSubmit,
} from "@/registry/default/ui/prompt-input"
import { Response, ResponseLink } from "@/registry/default/ui/response"
import {
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/registry/default/ui/trace"

// The parts of the AI SDK's UIMessage this chat draws, so useChat's messages fit as they are.
type SourcePart = {
  type: "source-url"
  sourceId: string
  url: string
  title?: string
}
type SearchPart = {
  type: "tool-searchLogs"
  toolCallId: string
  input: { query: string }
} & (
  { state: "input-available" } | { state: "output-available"; output: string }
)
type RollbackPart = {
  type: "tool-rollback"
  toolCallId: string
  input: { service: string; version: string }
} & (
  | { state: "approval-requested"; approval: { id: string } }
  | {
      state: "approval-responded" | "output-available" | "output-denied"
      approval: { id: string; approved: boolean }
    }
)
type Part =
  | { type: "text"; text: string }
  | { type: "reasoning"; text: string; state: "streaming" | "done" }
  | SourcePart
  | SearchPart
  | RollbackPart
type ChatMessage = { id: string; role: "user" | "assistant"; parts: Part[] }
type Status = "ready" | "submitted" | "streaming"

const triggers: TriggerDefinition[] = [
  { char: "@", type: "service", items: ["checkout-api", "billing-api", "web"] },
  {
    char: "/",
    boundary: "start",
    type: "command",
    items: ["investigate", "rollback"],
  },
]

// Everything from here to `answer` stands in for your model and its tools.
const thought =
  "The deploy finished, but errors started right after it. I'll read the logs from that minute before suggesting anything."
const findings = `**checkout-api** has been failing since \`v2.4.0\` went out at 14:02. It reads \`STRIPE_WEBHOOK_SECRET\` at startup, and production doesn't have it [1](https://example.com/logs/checkout-api).

| Version | Error rate |
| --- | --- |
| v2.3.1 | 0.2% |
| v2.4.0 | 38% |

The runbook says to roll back first, then add the secret [2](https://example.com/runbooks/deploys).`
const sources: SourcePart[] = [
  {
    type: "source-url",
    sourceId: "logs",
    url: "https://example.com/logs/checkout-api",
    title: "checkout-api logs, 14:02 to 14:10",
  },
  {
    type: "source-url",
    sourceId: "runbook",
    url: "https://example.com/runbooks/deploys",
    title: "Runbook: failed deploys",
  },
]

function* write(before: Part[], text: string): Generator<Part[]> {
  const words = text.split(" ")
  for (let count = 1; count <= words.length; count++) {
    yield [...before, { type: "text", text: words.slice(0, count).join(" ") }]
  }
}

function* investigate(id: string): Generator<Part[]> {
  const words = thought.split(" ")
  for (let count = 1; count <= words.length; count++) {
    const text = words.slice(0, count).join(" ")
    yield [{ type: "reasoning", text, state: "streaming" }]
  }
  const reasoning: Part = { type: "reasoning", text: thought, state: "done" }
  const search = {
    type: "tool-searchLogs",
    toolCallId: `${id}-search`,
    input: { query: "checkout-api level:error" },
  } as const
  for (let tick = 0; tick < 25; tick++) {
    yield [reasoning, { ...search, state: "input-available" }]
  }
  const found: Part[] = [
    reasoning,
    {
      ...search,
      state: "output-available",
      output:
        "14:02:11 Error: STRIPE_WEBHOOK_SECRET is not set\n14:02:11 exited with code 1\n14:02:16 restarting (attempt 2)",
    },
    ...sources,
  ]
  yield* write(found, findings)
  yield [
    ...found,
    { type: "text", text: findings },
    {
      type: "tool-rollback",
      toolCallId: `${id}-rollback`,
      input: { service: "checkout-api", version: "v2.3.1" },
      state: "approval-requested",
      approval: { id: `${id}-approval` },
    },
  ]
}

// Settles a rollback that is waiting for an answer, and leaves other parts as they are.
function answer(
  parts: Part[],
  approved: boolean,
  state: "approval-responded" | "output-available" | "output-denied"
): Part[] {
  return parts.map((part) =>
    part.type === "tool-rollback" &&
    (part.state === "approval-requested" || part.state === "approval-responded")
      ? { ...part, state, approval: { ...part.approval, approved } }
      : part
  )
}

function* decide(parts: Part[], approved: boolean): Generator<Part[]> {
  if (!approved) {
    yield* write(
      answer(parts, false, "output-denied"),
      "Okay, I left `v2.4.0` running. Adding `STRIPE_WEBHOOK_SECRET` to production and redeploying also fixes it."
    )
    return
  }
  for (let tick = 0; tick < 35; tick++) {
    yield answer(parts, true, "approval-responded")
  }
  yield* write(
    answer(parts, true, "output-available"),
    "`v2.3.1` is live and errors are back to **0.2%**. Add `STRIPE_WEBHOOK_SECRET` before you deploy `v2.4.0` again."
  )
}

const opening: ChatMessage[] = [
  {
    id: "0-user",
    role: "user",
    parts: [
      {
        type: "text",
        text: "Why is [@checkout-api](service:checkout-api) failing in production?",
      },
    ],
  },
  {
    id: "0-assistant",
    role: "assistant",
    parts: [...investigate("0")].at(-1)!,
  },
]

const Sources = createContext<SourcePart[]>([])

// The model cites its sources as [1](url), so a link to one of them is a citation.
function CitedLink({ href, children }: ComponentProps<"a">) {
  const source = use(Sources).find((item) => item.url === href)
  if (!source) return <ResponseLink href={href}>{children}</ResponseLink>
  return (
    <Citation>
      <CitationTrigger href={href} target="_blank" rel="noreferrer">
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </CitationTrigger>
      <CitationContent>
        <CitationSource>{new URL(source.url).hostname}</CitationSource>
        <CitationTitle>{source.title ?? source.url}</CitationTitle>
      </CitationContent>
    </Citation>
  )
}

const responseComponents = { a: CitedLink }

function Reasoning({
  part,
  live,
}: {
  part: Extract<Part, { type: "reasoning" }>
  live: boolean
}) {
  const thinking = live && part.state === "streaming"
  return (
    <TraceCollapsible>
      <TraceCollapsibleTrigger>
        <TraceLine status={thinking ? "running" : undefined}>
          <TraceIcon>
            <IconPlaceholder
              lucide="BrainIcon"
              tabler="IconBrain"
              hugeicons="BrainIcon"
              phosphor="BrainIcon"
              remixicon="RiBrainLine"
              aria-hidden="true"
            />
          </TraceIcon>
          <TraceTitle>{thinking ? "Thinking" : "Thought"}</TraceTitle>
        </TraceLine>
      </TraceCollapsibleTrigger>
      <TraceCollapsibleContent className="text-sm whitespace-pre-wrap">
        {part.text}
      </TraceCollapsibleContent>
    </TraceCollapsible>
  )
}

function Search({ part, live }: { part: SearchPart; live: boolean }) {
  const done = part.state === "output-available"
  return (
    <TraceCollapsible>
      <TraceCollapsibleTrigger>
        <TraceLine status={done ? undefined : live ? "running" : "pending"}>
          <TraceIcon>
            <IconPlaceholder
              lucide="SearchIcon"
              tabler="IconSearch"
              hugeicons="Search01Icon"
              phosphor="MagnifyingGlassIcon"
              remixicon="RiSearchLine"
              aria-hidden="true"
            />
          </TraceIcon>
          <TraceTitle>
            {done
              ? "Searched the logs"
              : live
                ? "Searching the logs"
                : "Stopped searching the logs"}
          </TraceTitle>
        </TraceLine>
      </TraceCollapsibleTrigger>
      <TraceCollapsibleContent>
        <CodeBlock size="sm">
          <CodeBlockContent className="max-h-48">
            {`> ${part.input.query}${done ? `\n${part.output}` : ""}`}
          </CodeBlockContent>
        </CodeBlock>
      </TraceCollapsibleContent>
    </TraceCollapsible>
  )
}

function Rollback({
  part,
  live,
  onRespond,
}: {
  part: RollbackPart
  live: boolean
  onRespond: (approved: boolean) => void
}) {
  const titleId = useId()
  const { service, version } = part.input

  if (part.state === "approval-requested") {
    return (
      <div
        role="group"
        aria-labelledby={titleId}
        className="flex flex-col gap-3 rounded-xl border p-3 text-sm"
      >
        <div>
          <p id={titleId} className="font-medium">
            Roll back {service} to {version}?
          </p>
          <p className="text-muted-foreground">
            This replaces the version running in production.
          </p>
        </div>
        <div className="flex gap-2">
          <Button size="sm" onClick={() => onRespond(true)}>
            Roll back
          </Button>
          <Button size="sm" variant="outline" onClick={() => onRespond(false)}>
            Not now
          </Button>
        </div>
      </div>
    )
  }

  const running = part.state === "approval-responded"
  return (
    <TraceLine
      status={running ? (live ? "running" : "pending") : undefined}
      // Read out, since it takes the place of the buttons.
      role="status"
    >
      <TraceIcon>
        <IconPlaceholder
          lucide="Undo2Icon"
          tabler="IconArrowBackUp"
          hugeicons="ArrowTurnBackwardIcon"
          phosphor="ArrowUUpLeftIcon"
          remixicon="RiArrowGoBackLine"
          aria-hidden="true"
        />
      </TraceIcon>
      <TraceTitle>
        {part.state === "output-denied"
          ? `Didn't roll back ${service}`
          : running
            ? live
              ? `Rolling back ${service}`
              : `Stopped waiting for ${service} to roll back`
            : `Rolled back ${service} to ${version}`}
      </TraceTitle>
    </TraceLine>
  )
}

function Reply({
  parts,
  live,
  onRespond,
}: {
  parts: Part[]
  live: boolean
  onRespond: (approved: boolean) => void
}) {
  return (
    <Sources value={parts.filter((part) => part.type === "source-url")}>
      {live && parts.length === 0 && (
        <TraceLine status="running">
          <TraceTitle>Thinking</TraceTitle>
        </TraceLine>
      )}
      {parts.map((part, index) => {
        switch (part.type) {
          case "text":
            return (
              <Response
                key={index}
                components={responseComponents}
                isAnimating={live && index === parts.length - 1}
              >
                {part.text}
              </Response>
            )
          case "reasoning":
            return <Reasoning key={index} part={part} live={live} />
          case "tool-searchLogs":
            return <Search key={part.toolCallId} part={part} live={live} />
          case "tool-rollback":
            return (
              <Rollback
                key={part.toolCallId}
                part={part}
                live={live}
                onRespond={onRespond}
              />
            )
          default:
            return null
        }
      })}
    </Sources>
  )
}

// What people typed, with its tokens drawn as they were in the prompt.
function Prompt({ text }: { text: string }) {
  return fromText(text).map((part, index) =>
    typeof part === "string" ? (
      part
    ) : (
      <span
        key={index}
        className="rounded-md bg-primary-foreground/15 px-1.5 py-0.5 font-medium"
      >
        {part.label}
      </span>
    )
  )
}

export function Chat02() {
  const [messages, setMessages] = useState(opening)
  const [status, setStatus] = useState<Status>("ready")
  const [editor] = useState(createTokenInputController)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  // Shows each step of a reply in the last message. Swap this, `send`, `respond` and `stop`
  // for useChat's sendMessage, addToolApprovalResponse and stop.
  function play(steps: Generator<Part[]>) {
    timer.current = setTimeout(() => {
      const { value: parts, done } = steps.next()
      if (done) {
        setStatus("ready")
        return
      }
      setStatus("streaming")
      setMessages((current) =>
        current.map((message, index) =>
          index === current.length - 1 ? { ...message, parts } : message
        )
      )
      play(steps)
    }, 40)
  }

  function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const text = editor.getText().trim()
    if (!text || status !== "ready") return
    // Messages are only ever appended, so the count is a unique id.
    const id = String(messages.length)
    setMessages([
      // Moving on without answering a question declines it.
      ...messages.map((message) => ({
        ...message,
        parts: answer(message.parts, false, "output-denied"),
      })),
      { id: `${id}-user`, role: "user", parts: [{ type: "text", text }] },
      { id: `${id}-assistant`, role: "assistant", parts: [] },
    ])
    editor.clear()
    setStatus("submitted")
    play(investigate(id))
  }

  function respond(approved: boolean) {
    if (status !== "ready") return
    setStatus("submitted")
    play(decide(messages.at(-1)!.parts, approved))
    // The buttons are about to go, and would take the keyboard's place on the page with them.
    editor.focus()
  }

  function stop() {
    clearTimeout(timer.current)
    setStatus("ready")
  }

  return (
    <div className="flex h-160 w-full max-w-2xl flex-col overflow-hidden rounded-xl border bg-card">
      <MessageScrollerProvider autoScroll>
        <MessageScroller className="flex-1">
          <MessageScrollerViewport aria-label="Conversation">
            <MessageScrollerContent className="gap-6 p-4">
              {messages.map((message, index) => (
                <MessageScrollerItem
                  key={message.id}
                  messageId={message.id}
                  scrollAnchor={message.role === "user"}
                >
                  <Message align={message.role === "user" ? "end" : "start"}>
                    <MessageContent className="gap-3">
                      {message.role === "user" ? (
                        <Bubble>
                          <BubbleContent className="whitespace-pre-wrap">
                            {message.parts.map(
                              (part, index) =>
                                part.type === "text" && (
                                  <Prompt key={index} text={part.text} />
                                )
                            )}
                          </BubbleContent>
                        </Bubble>
                      ) : (
                        <Reply
                          parts={message.parts}
                          live={
                            status !== "ready" && index === messages.length - 1
                          }
                          onRespond={respond}
                        />
                      )}
                    </MessageContent>
                  </Message>
                </MessageScrollerItem>
              ))}
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton />
        </MessageScroller>
      </MessageScrollerProvider>
      <div className="p-3">
        <PromptInput onSubmit={send}>
          <PromptEditor
            controller={editor}
            triggers={triggers}
            history={messages.flatMap((message) =>
              message.role === "user"
                ? message.parts.flatMap((part) =>
                    part.type === "text" ? part.text : []
                  )
                : []
            )}
            placeholder="Ask anything. Type @ or /"
            aria-label="Message"
          />
          <InputGroupAddon align="block-end">
            <PromptInputSubmit status={status} onStop={stop} />
          </InputGroupAddon>
        </PromptInput>
      </div>
    </div>
  )
}

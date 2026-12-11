"use client"

import { MentionInput } from "@/registry/default/ui/mention-input"

const people = [
  { value: "ada", label: "Ada Lovelace" },
  { value: "alan", label: "Alan Turing" },
  { value: "grace", label: "Grace Hopper" },
  { value: "katherine", label: "Katherine Johnson" },
  { value: "linus", label: "Linus Torvalds" },
]

const commands = [
  { value: "assign", label: "Assign to someone" },
  { value: "label", label: "Add a label" },
  { value: "estimate", label: "Set an estimate" },
  { value: "close", label: "Close the issue" },
]

export default function MentionInputDemo() {
  return (
    <MentionInput
      triggers={{ "@": people, "/": commands }}
      placeholder="Type @ to mention someone or / for a command"
      aria-label="Comment"
      className="max-w-md"
    />
  )
}

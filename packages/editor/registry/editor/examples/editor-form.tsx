"use client"

import { useState } from "react"

import { Button } from "@/registry/default/ui/button"
import { Field, FieldError, FieldLabel } from "@/registry/default/ui/field"
import {
  Editor,
  EditorBubbleMenu,
  EditorButton,
  EditorContent,
  EditorKit,
  EditorLinkButton,
} from "@/registry/editor/ui/editor"

export default function EditorForm() {
  const [invalid, setInvalid] = useState(false)
  const [sent, setSent] = useState("")

  return (
    <form
      className="flex w-full max-w-md flex-col gap-3"
      onSubmit={(event) => {
        event.preventDefault()
        const comment = String(new FormData(event.currentTarget).get("comment"))
        setInvalid(!comment)
        setSent(comment)
      }}
    >
      <Field invalid={invalid}>
        <FieldLabel id="comment-label">Comment</FieldLabel>
        <Editor
          name="comment"
          extensions={[EditorKit.configure({ placeholder: "Add a comment…" })]}
          aria-labelledby="comment-label"
          aria-describedby={invalid ? "comment-error" : undefined}
          aria-invalid={invalid}
          onValueChange={(value) => value && setInvalid(false)}
        >
          <EditorContent className="min-h-20" />
          <EditorBubbleMenu>
            <EditorButton action="bold" />
            <EditorButton action="italic" />
            <EditorButton action="code" />
            <EditorLinkButton />
          </EditorBubbleMenu>
        </Editor>
        <FieldError id="comment-error" match={invalid}>
          Write a comment first.
        </FieldError>
      </Field>
      <Button type="submit" className="self-end">
        Comment
      </Button>
      {sent && (
        <pre className="overflow-x-auto rounded-lg bg-muted p-3 font-mono text-xs whitespace-pre-wrap">
          {sent}
        </pre>
      )}
    </form>
  )
}

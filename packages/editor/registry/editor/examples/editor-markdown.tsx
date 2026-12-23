"use client"

import { useState } from "react"

import {
  Editor,
  EditorButton,
  EditorContent,
  EditorToolbar,
} from "@/registry/editor/ui/editor"

const initial = `## Release notes

Edit this, or paste some **Markdown**, and the Markdown below follows along.

- Tables, task lists and \`code\` come through too`

export default function EditorMarkdown() {
  const [markdown, setMarkdown] = useState(initial)

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <Editor
        format="markdown"
        value={markdown}
        onValueChange={setMarkdown}
        aria-label="Release notes"
      >
        <EditorToolbar>
          <EditorButton action="heading2" />
          <EditorButton action="bold" />
          <EditorButton action="italic" />
          <EditorButton action="code" />
          <EditorButton action="bulletList" />
        </EditorToolbar>
        <EditorContent className="min-h-24" />
      </Editor>
      <pre className="overflow-x-auto rounded-lg bg-muted p-3 font-mono text-xs whitespace-pre-wrap">
        {markdown}
      </pre>
    </div>
  )
}

"use client"

import { useState } from "react"

import {
  Editor,
  EditorButton,
  EditorContent,
  EditorToolbar,
} from "@/registry/editor/ui/editor"

const content = "<p>Edit this, and the HTML below follows along.</p>"

export default function EditorOutput() {
  const [html, setHtml] = useState(content)

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <Editor value={html} onValueChange={setHtml} aria-label="Message">
        <EditorToolbar>
          <EditorButton action="bold" />
          <EditorButton action="italic" />
          <EditorButton action="bulletList" />
        </EditorToolbar>
        <EditorContent className="min-h-24" />
      </Editor>
      <pre className="overflow-x-auto rounded-lg bg-muted p-3 font-mono text-xs whitespace-pre-wrap">
        {html}
      </pre>
    </div>
  )
}

"use client"

import {
  Editor,
  EditorBubbleMenu,
  EditorButton,
  EditorContent,
  EditorFloatingMenu,
  EditorKit,
  EditorLinkButton,
  EditorSlashMenu,
} from "@/registry/editor/ui/editor"

export default function EditorMinimal() {
  return (
    <Editor
      extensions={[
        EditorKit.configure({
          placeholder: "Type / for blocks, or select text to format it…",
        }),
      ]}
      aria-label="Notes"
      className="max-w-md"
    >
      <EditorContent className="min-h-40" />
      <EditorBubbleMenu>
        <EditorButton action="bold" />
        <EditorButton action="italic" />
        <EditorButton action="code" />
        <EditorLinkButton />
      </EditorBubbleMenu>
      <EditorFloatingMenu>
        <EditorButton action="heading2" />
        <EditorButton action="bulletList" />
        <EditorButton action="taskList" />
        <EditorButton action="blockquote" />
      </EditorFloatingMenu>
      <EditorSlashMenu />
    </Editor>
  )
}

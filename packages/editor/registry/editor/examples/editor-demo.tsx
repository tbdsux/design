"use client"

import {
  Editor,
  EditorActionMenu,
  EditorBubbleMenu,
  EditorButton,
  EditorCharacterCount,
  EditorContent,
  EditorDragHandle,
  EditorImageButton,
  EditorKit,
  EditorLinkButton,
  EditorSlashMenu,
  EditorToolbar,
} from "@/registry/editor/ui/editor"
import { ToolbarSeparator } from "@/registry/default/ui/toolbar"

const content = `
<h2>Release notes</h2>
<p>Select any text to format it, or type <code>/</code> on a new line to add a block.</p>
<ul data-type="taskList">
  <li data-type="taskItem" data-checked="true"><p>Ship the editor</p></li>
  <li data-type="taskItem" data-checked="false"><p>Write the <mark>migration guide</mark></p></li>
</ul>
<blockquote><p>Markdown shortcuts work too: start a line with <code>#</code>, <code>-</code> or <code>&gt;</code>.</p></blockquote>
<table>
  <tr><th><p>Plan</p></th><th><p>Seats</p></th></tr>
  <tr><td><p>Team</p></td><td><p>10</p></td></tr>
</table>
`

export default function EditorDemo() {
  return (
    <Editor
      content={content}
      extensions={[
        EditorKit.configure({ placeholder: "Write, or type / for blocks…" }),
      ]}
      aria-label="Release notes"
    >
      <EditorToolbar>
        <EditorButton action="undo" />
        <EditorButton action="redo" />
        <ToolbarSeparator />
        <EditorActionMenu
          label="Text style"
          actions={["paragraph", "heading1", "heading2", "heading3"]}
        />
        <EditorActionMenu
          label="List"
          actions={["bulletList", "orderedList", "taskList"]}
        />
        <EditorButton action="blockquote" />
        <EditorButton action="codeBlock" />
        <ToolbarSeparator />
        <EditorButton action="bold" />
        <EditorButton action="italic" />
        <EditorButton action="underline" />
        <EditorButton action="strike" />
        <EditorButton action="code" />
        <EditorButton action="highlight" />
        <EditorLinkButton />
        <ToolbarSeparator />
        <EditorActionMenu
          label="Align"
          actions={["alignLeft", "alignCenter", "alignRight", "alignJustify"]}
        />
        <ToolbarSeparator />
        <EditorImageButton />
        <EditorActionMenu
          label="Table"
          actions={[
            "table",
            "addRowBefore",
            "addRowAfter",
            "addColumnBefore",
            "addColumnAfter",
            "mergeOrSplit",
            "toggleHeaderRow",
            "deleteRow",
            "deleteColumn",
            "deleteTable",
          ]}
        />
        <EditorButton action="horizontalRule" />
      </EditorToolbar>
      <EditorContent className="min-h-72" />
      <EditorBubbleMenu>
        <EditorButton action="bold" />
        <EditorButton action="italic" />
        <EditorButton action="strike" />
        <EditorButton action="code" />
        <EditorLinkButton />
      </EditorBubbleMenu>
      <EditorDragHandle />
      <EditorSlashMenu />
      <EditorCharacterCount />
    </Editor>
  )
}

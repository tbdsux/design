"use client"

import { Subscript } from "@tiptap/extension-subscript"
import { Superscript } from "@tiptap/extension-superscript"

import { IconPlaceholder } from "@/components/icon-placeholder"
import {
  Editor,
  EditorButton,
  EditorContent,
  EditorKit,
  EditorSlashMenu,
  EditorToolbar,
  type EditorAction,
} from "@/registry/editor/ui/editor"
import { ToolbarSeparator } from "@/registry/default/ui/toolbar"

const subscript: EditorAction = {
  label: "Subscript",
  shortcut: "Mod+,",
  icon: (
    <IconPlaceholder
      lucide="SubscriptIcon"
      tabler="IconSubscript"
      hugeicons="TextSubscriptIcon"
      phosphor="TextSubscriptIcon"
      remixicon="RiSubscript"
    />
  ),
  isActive: (editor) => editor.isActive("subscript"),
  run: (chain) => chain.toggleSubscript(),
}

const superscript: EditorAction = {
  label: "Superscript",
  shortcut: "Mod+.",
  icon: (
    <IconPlaceholder
      lucide="SuperscriptIcon"
      tabler="IconSuperscript"
      hugeicons="TextSuperscriptIcon"
      phosphor="TextSuperscriptIcon"
      remixicon="RiSuperscript"
    />
  ),
  isActive: (editor) => editor.isActive("superscript"),
  run: (chain) => chain.toggleSuperscript(),
}

export default function EditorExtensions() {
  return (
    <Editor
      content="<p>Water is H<sub>2</sub>O, and E = mc<sup>2</sup>.</p>"
      extensions={[
        EditorKit.configure({ table: false, image: false }),
        Subscript,
        Superscript,
      ]}
      aria-label="Formula notes"
      className="max-w-md"
    >
      <EditorToolbar>
        <EditorButton action="bold" />
        <EditorButton action="italic" />
        <ToolbarSeparator />
        <EditorButton action={subscript} />
        <EditorButton action={superscript} />
      </EditorToolbar>
      <EditorContent className="min-h-24" />
      <EditorSlashMenu />
    </Editor>
  )
}

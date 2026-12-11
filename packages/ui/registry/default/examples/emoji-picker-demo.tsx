"use client"

import * as React from "react"

import {
  EmojiPicker,
  EmojiPickerContent,
  EmojiPickerFooter,
  EmojiPickerSearch,
} from "@/registry/default/ui/emoji-picker"

export default function EmojiPickerDemo() {
  const [emoji, setEmoji] = React.useState<string | null>(null)

  return (
    <div className="flex flex-col items-center gap-4">
      <EmojiPicker
        className="border"
        onEmojiSelect={({ emoji }) => setEmoji(emoji)}
      >
        <EmojiPickerSearch />
        <EmojiPickerContent />
        <EmojiPickerFooter />
      </EmojiPicker>
      <p className="text-sm text-muted-foreground">
        {emoji ? `You picked ${emoji}` : "Pick an emoji"}
      </p>
    </div>
  )
}

"use client"

import * as React from "react"

import { Button } from "@/registry/default/ui/button"
import {
  EmojiPicker,
  EmojiPickerContent,
  EmojiPickerFooter,
  EmojiPickerSearch,
} from "@/registry/default/ui/emoji-picker"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/registry/default/ui/popover"

export default function EmojiPickerPopover() {
  const [open, setOpen] = React.useState(false)
  const [emoji, setEmoji] = React.useState("🙂")

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={<Button variant="outline" size="icon" />}
        aria-label={`Reaction: ${emoji}`}
        className="text-lg"
      >
        {emoji}
      </PopoverTrigger>
      <PopoverContent className="w-fit p-0">
        <EmojiPicker
          onEmojiSelect={({ emoji }) => {
            setEmoji(emoji)
            setOpen(false)
          }}
        >
          <EmojiPickerSearch />
          <EmojiPickerContent />
          <EmojiPickerFooter />
        </EmojiPicker>
      </PopoverContent>
    </Popover>
  )
}

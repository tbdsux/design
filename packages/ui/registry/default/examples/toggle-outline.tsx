import { IconPlaceholder } from "@/components/icon-placeholder"
import { Toggle } from "@/registry/default/ui/toggle"

export default function ToggleOutline() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Toggle variant="outline">
        <IconPlaceholder
          lucide="ItalicIcon"
          tabler="IconItalic"
          hugeicons="TextItalicIcon"
          phosphor="TextItalicIcon"
          remixicon="RiItalic"
          aria-hidden="true"
        />
        Italic
      </Toggle>
      <Toggle variant="outline">
        <IconPlaceholder
          lucide="BoldIcon"
          tabler="IconBold"
          hugeicons="TextBoldIcon"
          phosphor="TextBIcon"
          remixicon="RiBold"
          aria-hidden="true"
        />
        Bold
      </Toggle>
    </div>
  )
}

import { IconPlaceholder } from "@/components/icon-placeholder"
import { Toggle } from "@/registry/default/ui/toggle"

export default function ToggleText() {
  return (
    <Toggle>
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
  )
}

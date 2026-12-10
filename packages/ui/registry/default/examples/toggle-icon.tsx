import { IconPlaceholder } from "@/components/icon-placeholder"
import { Toggle } from "@/registry/default/ui/toggle"

export default function ToggleIcon() {
  return (
    <Toggle aria-label="Underline" variant="outline">
      <IconPlaceholder
        lucide="UnderlineIcon"
        tabler="IconUnderline"
        hugeicons="TextUnderlineIcon"
        phosphor="TextUnderlineIcon"
        remixicon="RiUnderline"
        aria-hidden="true"
      />
    </Toggle>
  )
}

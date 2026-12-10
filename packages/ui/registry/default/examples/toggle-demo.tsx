import { IconPlaceholder } from "@/components/icon-placeholder"
import { Toggle } from "@/registry/default/ui/toggle"

export default function ToggleDemo() {
  return (
    <Toggle size="sm" variant="outline">
      <IconPlaceholder
        lucide="BookmarkIcon"
        tabler="IconBookmark"
        hugeicons="Bookmark01Icon"
        phosphor="BookmarkSimpleIcon"
        remixicon="RiBookmarkLine"
        aria-hidden="true"
        className="group-aria-pressed/toggle:fill-foreground"
      />
      Bookmark
    </Toggle>
  )
}

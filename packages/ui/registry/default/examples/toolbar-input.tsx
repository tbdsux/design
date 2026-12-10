import { IconPlaceholder } from "@/components/icon-placeholder"
import {
  Toolbar,
  ToolbarButton,
  ToolbarInput,
  ToolbarSeparator,
} from "@/registry/default/ui/toolbar"

export default function ToolbarWithInput() {
  return (
    <Toolbar aria-label="Find in page">
      <ToolbarInput placeholder="Find" aria-label="Find in page" />
      <ToolbarSeparator />
      <ToolbarButton aria-label="Previous match">
        <IconPlaceholder
          lucide="ArrowUpIcon"
          tabler="IconArrowUp"
          hugeicons="ArrowUp02Icon"
          phosphor="ArrowUpIcon"
          remixicon="RiArrowUpLine"
          aria-hidden="true"
        />
      </ToolbarButton>
      <ToolbarButton aria-label="Next match">
        <IconPlaceholder
          lucide="ArrowDownIcon"
          tabler="IconArrowDown"
          hugeicons="ArrowDown02Icon"
          phosphor="ArrowDownIcon"
          remixicon="RiArrowDownLine"
          aria-hidden="true"
        />
      </ToolbarButton>
    </Toolbar>
  )
}

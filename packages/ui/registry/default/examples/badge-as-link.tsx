import { IconPlaceholder } from "@/components/icon-placeholder"
import { Badge } from "@/registry/default/ui/badge"

export default function BadgeAsLink() {
  return (
    <Badge render={<a href="#api-reference" />}>
      API reference
      <IconPlaceholder
        lucide="ArrowUpRightIcon"
        tabler="IconArrowUpRight"
        hugeicons="ArrowUpRight01Icon"
        phosphor="ArrowUpRightIcon"
        remixicon="RiArrowRightUpLine"
        aria-hidden="true"
        data-icon="inline-end"
      />
    </Badge>
  )
}

import { IconPlaceholder } from "@/components/icon-placeholder"
import { Badge } from "@/registry/default/ui/badge"

export default function BadgeWithIcon() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge variant="secondary">
        <IconPlaceholder
          lucide="BadgeCheckIcon"
          tabler="IconRosetteDiscountCheck"
          hugeicons="CheckmarkBadge01Icon"
          phosphor="SealCheckIcon"
          remixicon="RiVerifiedBadgeLine"
          aria-hidden="true"
          data-icon="inline-start"
        />
        Verified
      </Badge>
      <Badge variant="outline">
        Preview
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
    </div>
  )
}

import { IconPlaceholder } from "@/components/icon-placeholder"
import { Button } from "@/registry/default/ui/button"

export default function ButtonIcon() {
  return (
    <Button variant="outline" size="icon" aria-label="Upgrade">
      <IconPlaceholder
        lucide="CircleFadingArrowUpIcon"
        tabler="IconCircleArrowUp"
        hugeicons="CircleArrowUp01Icon"
        phosphor="ArrowCircleUpIcon"
        remixicon="RiArrowUpCircleLine"
        aria-hidden="true"
      />
    </Button>
  )
}

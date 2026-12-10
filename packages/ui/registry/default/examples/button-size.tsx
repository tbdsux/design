import { IconPlaceholder } from "@/components/icon-placeholder"
import { Button } from "@/registry/default/ui/button"

export default function ButtonSize() {
  return (
    <div className="flex flex-col items-start gap-6">
      {(["xs", "sm", "default", "lg"] as const).map((size) => (
        <div key={size} className="flex items-center gap-2">
          <Button variant="outline" size={size}>
            {size === "default" ? "Default" : size.toUpperCase()}
          </Button>
          <Button
            variant="outline"
            size={size === "default" ? "icon" : `icon-${size}`}
            aria-label="Open"
          >
            <IconPlaceholder
              lucide="ArrowUpRightIcon"
              tabler="IconArrowUpRight"
              hugeicons="ArrowUpRight01Icon"
              phosphor="ArrowUpRightIcon"
              remixicon="RiArrowRightUpLine"
              aria-hidden="true"
            />
          </Button>
        </div>
      ))}
    </div>
  )
}

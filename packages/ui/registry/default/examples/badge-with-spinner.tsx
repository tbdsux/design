import { IconPlaceholder } from "@/components/icon-placeholder"
import { Badge } from "@/registry/default/ui/badge"

export default function BadgeWithSpinner() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge variant="secondary">
        <IconPlaceholder
          lucide="Loader2Icon"
          tabler="IconLoader2"
          hugeicons="Loading03Icon"
          phosphor="SpinnerIcon"
          remixicon="RiLoader4Line"
          aria-hidden="true"
          data-icon="inline-start"
          className="animate-spin"
        />
        Syncing
      </Badge>
      <Badge variant="outline">
        Deploying
        <IconPlaceholder
          lucide="Loader2Icon"
          tabler="IconLoader2"
          hugeicons="Loading03Icon"
          phosphor="SpinnerIcon"
          remixicon="RiLoader4Line"
          aria-hidden="true"
          data-icon="inline-end"
          className="animate-spin"
        />
      </Badge>
    </div>
  )
}

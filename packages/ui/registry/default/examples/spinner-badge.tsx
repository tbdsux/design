import { Badge } from "@/registry/default/ui/badge"
import { Spinner } from "@/registry/default/ui/spinner"

export default function SpinnerBadge() {
  return (
    <div className="flex items-center gap-4">
      <Badge>
        <Spinner data-icon="inline-start" aria-hidden />
        Syncing
      </Badge>
      <Badge variant="secondary">
        <Spinner data-icon="inline-start" aria-hidden />
        Updating
      </Badge>
      <Badge variant="outline">
        <Spinner data-icon="inline-start" aria-hidden />
        Processing
      </Badge>
    </div>
  )
}

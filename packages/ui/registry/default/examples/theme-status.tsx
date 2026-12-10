import { Badge } from "@/registry/default/ui/badge"

export default function ThemeStatus() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <Badge tone="success">Deployed</Badge>
      <Badge tone="warning">Degraded</Badge>
      <Badge tone="info">Scheduled</Badge>
      <Badge tone="destructive">Failed</Badge>
    </div>
  )
}

import { StatusDot } from "@/registry/default/ui/status-dot"

export default function StatusDotPulse() {
  return (
    <div className="flex items-center gap-2 text-sm">
      <StatusDot status="online" pulse aria-hidden="true" />
      All systems operational
    </div>
  )
}

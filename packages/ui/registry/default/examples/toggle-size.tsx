import { Toggle } from "@/registry/default/ui/toggle"

export default function ToggleSize() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Toggle variant="outline" size="xs">
        Extra small
      </Toggle>
      <Toggle variant="outline" size="sm">
        Small
      </Toggle>
      <Toggle variant="outline" size="default">
        Default
      </Toggle>
      <Toggle variant="outline" size="lg">
        Large
      </Toggle>
    </div>
  )
}

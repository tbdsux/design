import { Toggle as TogglePrimitive } from "@base-ui/react/toggle"
import { ToggleGroup as ToggleGroupPrimitive } from "@base-ui/react/toggle-group"

import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/registry/default/ui/segmented-control"

export default function SegmentedControlToggleGroup() {
  return (
    <SegmentedControl
      aria-label="Status"
      render={<ToggleGroupPrimitive defaultValue={["open"]} />}
    >
      <SegmentedControlItem render={<TogglePrimitive value="open" />}>
        Open
      </SegmentedControlItem>
      <SegmentedControlItem render={<TogglePrimitive value="closed" />}>
        Closed
      </SegmentedControlItem>
    </SegmentedControl>
  )
}

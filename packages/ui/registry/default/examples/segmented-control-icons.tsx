import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"

import { IconPlaceholder } from "@/components/icon-placeholder"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/registry/default/ui/segmented-control"

export default function SegmentedControlIcons() {
  return (
    <SegmentedControl
      aria-label="Layout"
      render={<RadioGroupPrimitive defaultValue="list" />}
    >
      <SegmentedControlItem render={<RadioPrimitive.Root value="list" />}>
        <IconPlaceholder
          lucide="ListIcon"
          tabler="IconList"
          hugeicons="ListViewIcon"
          phosphor="ListIcon"
          remixicon="RiListUnordered"
          aria-hidden="true"
          data-icon="inline-start"
        />
        List
      </SegmentedControlItem>
      <SegmentedControlItem render={<RadioPrimitive.Root value="grid" />}>
        <IconPlaceholder
          lucide="LayoutGridIcon"
          tabler="IconLayoutGrid"
          hugeicons="GridViewIcon"
          phosphor="SquaresFourIcon"
          remixicon="RiLayoutGridLine"
          aria-hidden="true"
          data-icon="inline-start"
        />
        Grid
      </SegmentedControlItem>
    </SegmentedControl>
  )
}

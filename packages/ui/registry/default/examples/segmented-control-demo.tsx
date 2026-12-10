import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"

import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/registry/default/ui/segmented-control"

export default function SegmentedControlDemo() {
  return (
    <SegmentedControl
      aria-label="Billing period"
      render={<RadioGroupPrimitive defaultValue="monthly" />}
    >
      <SegmentedControlItem render={<RadioPrimitive.Root value="monthly" />}>
        Monthly
      </SegmentedControlItem>
      <SegmentedControlItem render={<RadioPrimitive.Root value="yearly" />}>
        Yearly
      </SegmentedControlItem>
    </SegmentedControl>
  )
}

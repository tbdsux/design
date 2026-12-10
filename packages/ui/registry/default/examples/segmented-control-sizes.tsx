import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"

import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/registry/default/ui/segmented-control"

export default function SegmentedControlSizes() {
  return (
    <div className="flex flex-col items-center gap-4">
      {(["sm", "default", "lg"] as const).map((size) => (
        <SegmentedControl
          key={size}
          size={size}
          aria-label={`Billing period, ${size}`}
          render={<RadioGroupPrimitive defaultValue="monthly" />}
        >
          <SegmentedControlItem
            render={<RadioPrimitive.Root value="monthly" />}
          >
            Monthly
          </SegmentedControlItem>
          <SegmentedControlItem render={<RadioPrimitive.Root value="yearly" />}>
            Yearly
          </SegmentedControlItem>
        </SegmentedControl>
      ))}
    </div>
  )
}

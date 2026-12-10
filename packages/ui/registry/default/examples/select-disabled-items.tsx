import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/default/ui/select"

const plans = [
  { label: "Free", value: "free" },
  { label: "Pro", value: "pro" },
  { label: "Team", value: "team", disabled: true },
  { label: "Enterprise", value: "enterprise", disabled: true },
]

export default function SelectDisabledItems() {
  return (
    <Select items={plans}>
      <SelectTrigger className="w-48" aria-label="Plan">
        <SelectValue placeholder="Select a plan" />
      </SelectTrigger>
      <SelectContent>
        {plans.map((plan) => (
          <SelectItem
            key={plan.value}
            value={plan.value}
            disabled={plan.disabled}
          >
            {plan.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

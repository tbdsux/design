import { cn } from "cn"

import { Meter, MeterLabel, MeterValue } from "@/registry/default/ui/meter"

const usage = [
  { label: "CPU", value: 34 },
  { label: "Memory", value: 76 },
  { label: "Disk", value: 93 },
]

export default function MeterThreshold() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-6">
      {usage.map(({ label, value }) => (
        <Meter
          key={label}
          value={value}
          className={cn(
            value >= 90 && "**:data-[slot=meter-indicator]:bg-destructive",
            value >= 70 &&
              value < 90 &&
              "**:data-[slot=meter-indicator]:bg-amber-500"
          )}
        >
          <MeterLabel>{label}</MeterLabel>
          <MeterValue />
        </Meter>
      ))}
    </div>
  )
}

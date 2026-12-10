"use client"

import { Meter, MeterLabel, MeterValue } from "@/registry/default/ui/meter"

export default function MeterCustomValue() {
  return (
    <Meter
      value={12.4}
      max={16}
      getAriaValueText={(_, value) => `${value} of 16 GB`}
      className="w-full max-w-sm"
    >
      <MeterLabel>Memory</MeterLabel>
      <MeterValue>{(_, value) => `${value} of 16 GB`}</MeterValue>
    </Meter>
  )
}

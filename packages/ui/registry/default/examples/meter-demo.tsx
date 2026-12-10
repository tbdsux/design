import { Meter, MeterLabel, MeterValue } from "@/registry/default/ui/meter"

export default function MeterDemo() {
  return (
    <Meter value={24} className="w-full max-w-sm">
      <MeterLabel>Storage used</MeterLabel>
      <MeterValue />
    </Meter>
  )
}

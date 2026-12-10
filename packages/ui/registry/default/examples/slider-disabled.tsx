import { Slider } from "@/registry/default/ui/slider"

export default function SliderDisabled() {
  return (
    <Slider
      defaultValue={[50]}
      max={100}
      step={1}
      disabled
      aria-label="Volume"
      className="mx-auto w-full max-w-xs"
    />
  )
}

import { Slider } from "@/registry/default/ui/slider"

export default function SliderRange() {
  return (
    <Slider
      defaultValue={[25, 50]}
      max={100}
      step={5}
      aria-label="Price range"
      className="mx-auto w-full max-w-xs"
    />
  )
}

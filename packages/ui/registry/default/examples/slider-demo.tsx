import { Slider } from "@/registry/default/ui/slider"

export default function SliderDemo() {
  return (
    <Slider
      defaultValue={[75]}
      max={100}
      step={1}
      aria-label="Volume"
      className="mx-auto w-full max-w-xs"
    />
  )
}

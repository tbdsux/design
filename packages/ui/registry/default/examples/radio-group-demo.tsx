import { Label } from "@/registry/default/ui/label"
import { RadioGroup, RadioGroupItem } from "@/registry/default/ui/radio-group"

export default function RadioGroupDemo() {
  return (
    <RadioGroup defaultValue="comfortable" className="w-fit">
      <div className="flex items-center gap-3">
        <RadioGroupItem value="default" id="radio-group-demo-1" />
        <Label htmlFor="radio-group-demo-1">Default</Label>
      </div>
      <div className="flex items-center gap-3">
        <RadioGroupItem value="comfortable" id="radio-group-demo-2" />
        <Label htmlFor="radio-group-demo-2">Comfortable</Label>
      </div>
      <div className="flex items-center gap-3">
        <RadioGroupItem value="compact" id="radio-group-demo-3" />
        <Label htmlFor="radio-group-demo-3">Compact</Label>
      </div>
    </RadioGroup>
  )
}

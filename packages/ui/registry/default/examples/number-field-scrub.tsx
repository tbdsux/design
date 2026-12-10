import { Label } from "@/registry/default/ui/label"
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
  NumberFieldScrubArea,
} from "@/registry/default/ui/number-field"

export default function NumberFieldScrub() {
  return (
    <NumberField id="number-field-scrub" defaultValue={100} className="w-36">
      <NumberFieldScrubArea>
        <Label htmlFor="number-field-scrub">Amount</Label>
      </NumberFieldScrubArea>
      <NumberFieldGroup>
        <NumberFieldDecrement />
        <NumberFieldInput />
        <NumberFieldIncrement />
      </NumberFieldGroup>
    </NumberField>
  )
}

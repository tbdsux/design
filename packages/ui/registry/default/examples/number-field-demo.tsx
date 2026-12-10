import { Label } from "@/registry/default/ui/label"
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from "@/registry/default/ui/number-field"

export default function NumberFieldDemo() {
  return (
    <NumberField id="number-field-demo" defaultValue={3} min={0} className="w-36">
      <Label htmlFor="number-field-demo">Quantity</Label>
      <NumberFieldGroup>
        <NumberFieldDecrement />
        <NumberFieldInput />
        <NumberFieldIncrement />
      </NumberFieldGroup>
    </NumberField>
  )
}

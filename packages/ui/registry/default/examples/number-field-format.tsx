import { Label } from "@/registry/default/ui/label"
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from "@/registry/default/ui/number-field"

export default function NumberFieldFormat() {
  return (
    <div className="flex flex-wrap items-end gap-6">
      <NumberField
        id="number-field-price"
        defaultValue={24.5}
        min={0}
        step={0.5}
        format={{ style: "currency", currency: "USD" }}
        className="w-40"
      >
        <Label htmlFor="number-field-price">Price</Label>
        <NumberFieldGroup>
          <NumberFieldDecrement />
          <NumberFieldInput />
          <NumberFieldIncrement />
        </NumberFieldGroup>
      </NumberField>
      <NumberField
        id="number-field-discount"
        defaultValue={0.15}
        min={0}
        max={1}
        step={0.05}
        format={{ style: "percent" }}
        className="w-32"
      >
        <Label htmlFor="number-field-discount">Discount</Label>
        <NumberFieldGroup>
          <NumberFieldDecrement />
          <NumberFieldInput />
          <NumberFieldIncrement />
        </NumberFieldGroup>
      </NumberField>
    </div>
  )
}

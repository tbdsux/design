import { Field, FieldError, FieldLabel } from "@/registry/default/ui/field"
import {
  NativeSelect,
  NativeSelectOption,
} from "@/registry/default/ui/native-select"

export default function NativeSelectInvalid() {
  return (
    <Field invalid className="max-w-xs">
      <FieldLabel htmlFor="native-select-fruit">Fruit</FieldLabel>
      <NativeSelect
        id="native-select-fruit"
        aria-invalid
        aria-describedby="native-select-fruit-error"
      >
        <NativeSelectOption value="">Select a fruit</NativeSelectOption>
        <NativeSelectOption value="apple">Apple</NativeSelectOption>
        <NativeSelectOption value="banana">Banana</NativeSelectOption>
        <NativeSelectOption value="blueberry">Blueberry</NativeSelectOption>
      </NativeSelect>
      <FieldError id="native-select-fruit-error" match>
        Pick a fruit.
      </FieldError>
    </Field>
  )
}

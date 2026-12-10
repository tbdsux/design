import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/registry/default/ui/field"
import {
  NativeSelect,
  NativeSelectOption,
} from "@/registry/default/ui/native-select"

export default function NativeSelectField() {
  return (
    <Field className="max-w-xs">
      <FieldLabel htmlFor="native-select-country">Country</FieldLabel>
      <NativeSelect
        id="native-select-country"
        name="country"
        aria-describedby="native-select-country-description"
      >
        <NativeSelectOption value="">Select a country</NativeSelectOption>
        <NativeSelectOption value="ca">Canada</NativeSelectOption>
        <NativeSelectOption value="mx">Mexico</NativeSelectOption>
        <NativeSelectOption value="us">United States</NativeSelectOption>
      </NativeSelect>
      <FieldDescription id="native-select-country-description">
        Used to work out shipping costs.
      </FieldDescription>
    </Field>
  )
}

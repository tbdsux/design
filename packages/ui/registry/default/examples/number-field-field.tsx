import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/registry/default/ui/field"
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from "@/registry/default/ui/number-field"

export default function NumberFieldWithField() {
  return (
    <Field invalid className="w-full max-w-xs">
      <FieldLabel htmlFor="number-field-guests">Guests</FieldLabel>
      <NumberField
        id="number-field-guests"
        name="guests"
        defaultValue={12}
        min={1}
        max={10}
        allowOutOfRange
      >
        <NumberFieldGroup>
          <NumberFieldDecrement />
          <NumberFieldInput
            aria-invalid
            aria-describedby="number-field-guests-description number-field-guests-error"
          />
          <NumberFieldIncrement />
        </NumberFieldGroup>
      </NumberField>
      <FieldDescription id="number-field-guests-description">
        Up to 10 guests per booking.
      </FieldDescription>
      <FieldError id="number-field-guests-error" match>
        Too many guests for one booking.
      </FieldError>
    </Field>
  )
}

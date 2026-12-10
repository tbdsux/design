import { Field, FieldLabel } from "@/registry/default/ui/field"
import {
  OTPField,
  OTPFieldGroup,
  OTPFieldSeparator,
  OTPFieldSlot,
} from "@/registry/default/ui/otp-field"

export default function OTPFieldDisabled() {
  return (
    <Field className="w-fit" disabled>
      <FieldLabel htmlFor="otp-field-disabled">Verification code</FieldLabel>
      <OTPField id="otp-field-disabled" length={6} defaultValue="123456">
        <OTPFieldGroup>
          <OTPFieldSlot />
          <OTPFieldSlot />
          <OTPFieldSlot />
        </OTPFieldGroup>
        <OTPFieldSeparator />
        <OTPFieldGroup>
          <OTPFieldSlot />
          <OTPFieldSlot />
          <OTPFieldSlot />
        </OTPFieldGroup>
      </OTPField>
    </Field>
  )
}

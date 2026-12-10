import { Label } from "@/registry/default/ui/label"
import {
  OTPField,
  OTPFieldGroup,
  OTPFieldSeparator,
  OTPFieldSlot,
} from "@/registry/default/ui/otp-field"

export default function OTPFieldWithSeparator() {
  return (
    <>
      <Label htmlFor="otp-field-separator" className="sr-only">
        One-time password
      </Label>
      <OTPField id="otp-field-separator" length={6}>
        <OTPFieldGroup>
          <OTPFieldSlot />
          <OTPFieldSlot />
        </OTPFieldGroup>
        <OTPFieldSeparator />
        <OTPFieldGroup>
          <OTPFieldSlot />
          <OTPFieldSlot />
        </OTPFieldGroup>
        <OTPFieldSeparator />
        <OTPFieldGroup>
          <OTPFieldSlot />
          <OTPFieldSlot />
        </OTPFieldGroup>
      </OTPField>
    </>
  )
}

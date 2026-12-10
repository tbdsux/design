import { Label } from "@/registry/default/ui/label"
import {
  OTPField,
  OTPFieldGroup,
  OTPFieldSlot,
} from "@/registry/default/ui/otp-field"

export default function OTPFieldFourDigits() {
  return (
    <>
      <Label htmlFor="otp-field-pin" className="sr-only">
        PIN
      </Label>
      <OTPField id="otp-field-pin" length={4} mask>
        <OTPFieldGroup>
          <OTPFieldSlot />
          <OTPFieldSlot />
          <OTPFieldSlot />
          <OTPFieldSlot />
        </OTPFieldGroup>
      </OTPField>
    </>
  )
}

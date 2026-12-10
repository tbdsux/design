import { Label } from "@/registry/default/ui/label"
import {
  OTPField,
  OTPFieldGroup,
  OTPFieldSlot,
} from "@/registry/default/ui/otp-field"

export default function OTPFieldDemo() {
  return (
    <>
      <Label htmlFor="otp-field-demo" className="sr-only">
        One-time password
      </Label>
      <OTPField id="otp-field-demo" length={6}>
        <OTPFieldGroup>
          <OTPFieldSlot />
          <OTPFieldSlot />
          <OTPFieldSlot />
          <OTPFieldSlot />
          <OTPFieldSlot />
          <OTPFieldSlot />
        </OTPFieldGroup>
      </OTPField>
    </>
  )
}

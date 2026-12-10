"use client"

import { Label } from "@/registry/default/ui/label"
import {
  OTPField,
  OTPFieldGroup,
  OTPFieldSeparator,
  OTPFieldSlot,
} from "@/registry/default/ui/otp-field"

export default function OTPFieldAlphanumeric() {
  return (
    <>
      <Label htmlFor="otp-field-recovery" className="sr-only">
        Recovery code
      </Label>
      <OTPField
        id="otp-field-recovery"
        length={6}
        validationType="alphanumeric"
        normalizeValue={(value) => value.toUpperCase()}
      >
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
    </>
  )
}

"use client"

import * as React from "react"

import { Field, FieldError, FieldLabel } from "@/registry/default/ui/field"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/registry/default/ui/input-otp"

export default function InputOTPInvalid() {
  const [value, setValue] = React.useState("000000")

  return (
    <Field className="w-fit" invalid>
      <FieldLabel htmlFor="input-otp-invalid">Verification code</FieldLabel>
      <InputOTP
        id="input-otp-invalid"
        maxLength={6}
        value={value}
        onChange={setValue}
        aria-invalid
        aria-describedby="input-otp-invalid-error"
      >
        <InputOTPGroup>
          <InputOTPSlot index={0} aria-invalid />
          <InputOTPSlot index={1} aria-invalid />
        </InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup>
          <InputOTPSlot index={2} aria-invalid />
          <InputOTPSlot index={3} aria-invalid />
        </InputOTPGroup>
        <InputOTPSeparator />
        <InputOTPGroup>
          <InputOTPSlot index={4} aria-invalid />
          <InputOTPSlot index={5} aria-invalid />
        </InputOTPGroup>
      </InputOTP>
      <FieldError id="input-otp-invalid-error" match>
        That code is wrong or has expired.
      </FieldError>
    </Field>
  )
}

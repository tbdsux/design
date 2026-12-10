"use client"

import * as React from "react"

import { Field, FieldError, FieldLabel } from "@/registry/default/ui/field"
import {
  OTPField,
  OTPFieldGroup,
  OTPFieldSeparator,
  OTPFieldSlot,
} from "@/registry/default/ui/otp-field"

export default function OTPFieldInvalid() {
  const [value, setValue] = React.useState("000000")

  return (
    <Field className="w-fit" invalid>
      <FieldLabel htmlFor="otp-field-invalid">Verification code</FieldLabel>
      <OTPField
        id="otp-field-invalid"
        length={6}
        value={value}
        onValueChange={setValue}
      >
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
      <FieldError match>That code is wrong or has expired.</FieldError>
    </Field>
  )
}

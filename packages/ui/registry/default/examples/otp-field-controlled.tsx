"use client"

import * as React from "react"

import { Label } from "@/registry/default/ui/label"
import {
  OTPField,
  OTPFieldGroup,
  OTPFieldSlot,
} from "@/registry/default/ui/otp-field"

export default function OTPFieldControlled() {
  const [value, setValue] = React.useState("")

  return (
    <div className="space-y-2">
      <Label htmlFor="otp-field-controlled" className="sr-only">
        One-time password
      </Label>
      <OTPField
        id="otp-field-controlled"
        length={6}
        value={value}
        onValueChange={setValue}
      >
        <OTPFieldGroup>
          <OTPFieldSlot />
          <OTPFieldSlot />
          <OTPFieldSlot />
          <OTPFieldSlot />
          <OTPFieldSlot />
          <OTPFieldSlot />
        </OTPFieldGroup>
      </OTPField>
      <div className="text-center text-sm">
        {value === ""
          ? "Enter your one-time password."
          : `You entered: ${value}`}
      </div>
    </div>
  )
}

"use client"

import * as React from "react"
import { isValidPhoneNumber } from "libphonenumber-js"

import { Label } from "@/registry/default/ui/label"
import { PhoneInput } from "@/registry/default/ui/phone-input"

export default function PhoneInputValidation() {
  const [phone, setPhone] = React.useState("+4420794609")
  // Checked when focus leaves the field, not on every key.
  const [checked, setChecked] = React.useState(phone)
  const invalid = checked !== "" && !isValidPhoneNumber(checked)

  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <Label htmlFor="phone-input-validation">Mobile number</Label>
      <PhoneInput
        id="phone-input-validation"
        value={phone}
        onValueChange={setPhone}
        onBlur={() => setChecked(phone)}
        aria-invalid={invalid}
        aria-describedby={invalid ? "phone-input-validation-error" : undefined}
      />
      {invalid && (
        <p
          id="phone-input-validation-error"
          className="text-sm text-destructive"
        >
          This number looks too short. Check it and try again.
        </p>
      )}
    </div>
  )
}

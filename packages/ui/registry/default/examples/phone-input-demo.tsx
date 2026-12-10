"use client"

import * as React from "react"

import { Label } from "@/registry/default/ui/label"
import { PhoneInput } from "@/registry/default/ui/phone-input"

export default function PhoneInputDemo() {
  const [phone, setPhone] = React.useState("")

  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <Label htmlFor="phone-input-demo">Phone</Label>
      <PhoneInput
        id="phone-input-demo"
        value={phone}
        onValueChange={setPhone}
        placeholder="(201) 555-0123"
      />
      <p className="text-xs text-muted-foreground">
        Value: <code>{phone || "empty"}</code>
      </p>
    </div>
  )
}

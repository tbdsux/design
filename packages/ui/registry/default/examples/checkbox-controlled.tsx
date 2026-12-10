"use client"

import * as React from "react"

import { Checkbox } from "@/registry/default/ui/checkbox"
import { Label } from "@/registry/default/ui/label"

export default function CheckboxControlled() {
  const [checked, setChecked] = React.useState(true)

  return (
    <div className="flex flex-col gap-3">
      <Label>
        <Checkbox checked={checked} onCheckedChange={setChecked} />
        Send me a weekly digest
      </Label>
      <p className="text-sm text-muted-foreground">
        Digest is {checked ? "on" : "off"}.
      </p>
    </div>
  )
}

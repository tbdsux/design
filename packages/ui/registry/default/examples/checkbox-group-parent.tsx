"use client"

import * as React from "react"

import { Checkbox } from "@/registry/default/ui/checkbox"
import { CheckboxGroup } from "@/registry/default/ui/checkbox-group"
import { Label } from "@/registry/default/ui/label"

const permissions = [
  { value: "read", label: "Read" },
  { value: "write", label: "Write" },
  { value: "delete", label: "Delete" },
]

export default function CheckboxGroupParent() {
  const [value, setValue] = React.useState(["read"])

  return (
    <CheckboxGroup
      value={value}
      onValueChange={setValue}
      allValues={permissions.map((permission) => permission.value)}
      aria-labelledby="checkbox-group-parent-label"
    >
      <Label id="checkbox-group-parent-label">
        <Checkbox parent />
        All permissions
      </Label>
      <div className="flex flex-col gap-3 ps-6">
        {permissions.map(({ value, label }) => (
          <Label key={value} className="font-normal">
            <Checkbox value={value} />
            {label}
          </Label>
        ))}
      </div>
    </CheckboxGroup>
  )
}

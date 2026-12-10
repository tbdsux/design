"use client"

import { useState } from "react"

import { Label } from "@/registry/default/ui/label"
import { Switch } from "@/registry/default/ui/switch"

export default function SwitchControlled() {
  const [checked, setChecked] = useState(false)

  return (
    <div className="flex flex-col items-start gap-3">
      <Label>
        <Switch checked={checked} onCheckedChange={setChecked} />
        Notifications
      </Label>
      <p className="text-sm text-muted-foreground">
        Notifications are {checked ? "on" : "off"}.
      </p>
    </div>
  )
}

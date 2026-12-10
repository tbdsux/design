"use client"

import * as React from "react"

import { IconPlaceholder } from "@/components/icon-placeholder"
import { Toggle } from "@/registry/default/ui/toggle"

export default function ToggleControlled() {
  const [muted, setMuted] = React.useState(false)

  return (
    <Toggle variant="outline" pressed={muted} onPressedChange={setMuted}>
      {muted ? (
        <IconPlaceholder
          lucide="BellOffIcon"
          tabler="IconBellOff"
          hugeicons="NotificationOff01Icon"
          phosphor="BellSlashIcon"
          remixicon="RiNotificationOffLine"
          aria-hidden="true"
        />
      ) : (
        <IconPlaceholder
          lucide="BellIcon"
          tabler="IconBell"
          hugeicons="Notification01Icon"
          phosphor="BellIcon"
          remixicon="RiNotification3Line"
          aria-hidden="true"
        />
      )}
      Mute
    </Toggle>
  )
}

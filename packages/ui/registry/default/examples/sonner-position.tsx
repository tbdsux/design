"use client"

import { toast, type ToasterProps } from "sonner"

import { Button } from "@/registry/default/ui/button"

const positions: { label: string; value: ToasterProps["position"] }[] = [
  { label: "Top Left", value: "top-left" },
  { label: "Top Center", value: "top-center" },
  { label: "Top Right", value: "top-right" },
  { label: "Bottom Left", value: "bottom-left" },
  { label: "Bottom Center", value: "bottom-center" },
  { label: "Bottom Right", value: "bottom-right" },
]

export default function SonnerPosition() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {positions.map(({ label, value }) => (
        <Button
          key={value}
          variant="outline"
          onClick={() => toast("Event has been created", { position: value })}
        >
          {label}
        </Button>
      ))}
    </div>
  )
}

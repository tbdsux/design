"use client"

import * as React from "react"

import { Button } from "@/registry/default/ui/button"
import { Input } from "@/registry/default/ui/input"
import { Label } from "@/registry/default/ui/label"
import { Tour, type TourStep } from "@/registry/default/ui/tour"

const steps: TourStep[] = [
  {
    target: "#tour-controlled-name",
    title: "Your name",
    description: "It shows on your profile and in comments.",
    side: "right",
  },
  {
    target: "#tour-controlled-email",
    title: "Your email",
    description: "We send receipts and sign-in links here.",
    side: "right",
  },
  {
    target: "#tour-controlled-save",
    title: "Save",
    description: "Changes apply right away.",
  },
]

export default function TourControlled() {
  const [open, setOpen] = React.useState(false)
  const [step, setStep] = React.useState(0)

  return (
    <div className="flex w-full max-w-xs flex-col gap-4">
      <div className="flex flex-col gap-2">
        <Label htmlFor="tour-controlled-name">Name</Label>
        <Input id="tour-controlled-name" defaultValue="Ana Lima" />
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="tour-controlled-email">Email</Label>
        <Input
          id="tour-controlled-email"
          type="email"
          defaultValue="ana@example.com"
        />
      </div>
      <div className="flex items-center gap-2">
        <Button id="tour-controlled-save">Save</Button>
        <Button variant="link" onClick={() => setOpen(true)}>
          What&apos;s this?
        </Button>
        <span className="ms-auto text-xs text-muted-foreground tabular-nums">
          {open ? `On step ${step + 1}` : "Closed"}
        </span>
      </div>
      <Tour
        steps={steps}
        open={open}
        onOpenChange={setOpen}
        step={step}
        onStepChange={setStep}
      />
    </div>
  )
}

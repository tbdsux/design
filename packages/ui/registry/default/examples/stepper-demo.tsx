"use client"

import * as React from "react"

import { Button } from "@/registry/default/ui/button"
import {
  Stepper,
  StepperContent,
  StepperIndicator,
  StepperItem,
  StepperTitle,
} from "@/registry/default/ui/stepper"

const steps = ["Account", "Workspace", "Invite team", "Done"]

export default function StepperDemo() {
  const [step, setStep] = React.useState(2)

  return (
    <div className="flex w-full max-w-lg flex-col gap-8">
      <Stepper value={step} aria-label="Setup progress">
        {steps.map((title, index) => (
          <StepperItem key={title} step={index + 1}>
            <StepperIndicator />
            <StepperContent>
              <StepperTitle>{title}</StepperTitle>
            </StepperContent>
          </StepperItem>
        ))}
      </Stepper>
      <div className="flex justify-between">
        <Button
          variant="outline"
          disabled={step === 1}
          onClick={() => setStep(step - 1)}
        >
          Back
        </Button>
        <Button
          disabled={step === steps.length}
          onClick={() => setStep(step + 1)}
        >
          Next
        </Button>
      </div>
    </div>
  )
}

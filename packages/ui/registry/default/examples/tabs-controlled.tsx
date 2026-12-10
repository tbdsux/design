"use client"

import * as React from "react"

import { Button } from "@/registry/default/ui/button"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/registry/default/ui/tabs"

const steps = ["details", "shipping", "payment"]

export default function TabsControlled() {
  const [step, setStep] = React.useState("details")
  const next = steps[steps.indexOf(step) + 1]

  return (
    <Tabs value={step} onValueChange={setStep} className="w-full max-w-sm">
      <TabsList>
        <TabsTrigger value="details">Details</TabsTrigger>
        <TabsTrigger value="shipping">Shipping</TabsTrigger>
        <TabsTrigger value="payment">Payment</TabsTrigger>
      </TabsList>
      <TabsContent value="details" className="text-muted-foreground">
        Enter your name and email.
      </TabsContent>
      <TabsContent value="shipping" className="text-muted-foreground">
        Choose a delivery address.
      </TabsContent>
      <TabsContent value="payment" className="text-muted-foreground">
        Review your order and pay.
      </TabsContent>
      <Button
        variant="outline"
        className="self-start"
        disabled={!next}
        onClick={() => setStep(next)}
      >
        Next step
      </Button>
    </Tabs>
  )
}

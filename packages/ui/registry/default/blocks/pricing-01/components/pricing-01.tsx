"use client"

import { useState } from "react"
import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"

import { IconPlaceholder } from "@/components/icon-placeholder"
import { Badge } from "@/registry/default/ui/badge"
import { Button } from "@/registry/default/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/default/ui/card"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/registry/default/ui/segmented-control"

type Period = "monthly" | "yearly"

const plans = [
  {
    name: "Starter",
    description: "For side projects and trying things out.",
    price: { monthly: 0, yearly: 0 },
    cta: "Start for free",
    features: ["1 project", "1,000 requests a month", "Community support"],
  },
  {
    name: "Pro",
    description: "For small teams shipping to production.",
    price: { monthly: 24, yearly: 19 },
    cta: "Start a free trial",
    popular: true,
    features: [
      "Unlimited projects",
      "100,000 requests a month",
      "Up to 10 seats",
      "Email support",
    ],
  },
  {
    name: "Enterprise",
    description: "For companies with security and scale needs.",
    price: { monthly: 99, yearly: 79 },
    cta: "Contact sales",
    features: [
      "Everything in Pro",
      "Unlimited seats",
      "SSO and audit logs",
      "A dedicated support engineer",
    ],
  },
]

export function Pricing01() {
  const [period, setPeriod] = useState<Period>("monthly")

  return (
    <div className="flex w-full max-w-5xl flex-col items-center gap-8">
      <div className="flex flex-col items-center gap-2 text-center">
        <h2 className="font-heading text-3xl font-semibold tracking-tight">
          Simple pricing
        </h2>
        <p className="text-muted-foreground">
          Start free. Upgrade when your team grows.
        </p>
      </div>
      <SegmentedControl
        aria-label="Billing period"
        render={
          <RadioGroupPrimitive
            value={period}
            onValueChange={(value) => setPeriod(value as Period)}
          />
        }
      >
        <SegmentedControlItem render={<RadioPrimitive.Root value="monthly" />}>
          Monthly
        </SegmentedControlItem>
        <SegmentedControlItem render={<RadioPrimitive.Root value="yearly" />}>
          Yearly · save 20%
        </SegmentedControlItem>
      </SegmentedControl>
      <div className="grid w-full gap-4 md:grid-cols-3">
        {plans.map((plan) => (
          <Card
            key={plan.name}
            className={plan.popular ? "ring-2 ring-primary" : undefined}
          >
            <CardHeader>
              <CardTitle>{plan.name}</CardTitle>
              <CardDescription>{plan.description}</CardDescription>
              {plan.popular && (
                <CardAction>
                  <Badge>Popular</Badge>
                </CardAction>
              )}
            </CardHeader>
            <CardContent className="flex flex-1 flex-col gap-6">
              <p className="flex items-baseline gap-1">
                <span className="font-heading text-4xl font-semibold tabular-nums">
                  ${plan.price[period]}
                </span>
                <span className="text-muted-foreground">
                  {plan.price[period] === 0
                    ? "forever"
                    : period === "yearly"
                      ? "per seat / month, billed yearly"
                      : "per seat / month"}
                </span>
              </p>
              <ul className="flex flex-col gap-2">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <IconPlaceholder
                      lucide="CheckIcon"
                      tabler="IconCheck"
                      hugeicons="Tick02Icon"
                      phosphor="CheckIcon"
                      remixicon="RiCheckLine"
                      aria-hidden="true"
                      className="size-4 text-primary"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button
                variant={plan.popular ? "default" : "outline"}
                className="w-full"
              >
                {plan.cta}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}

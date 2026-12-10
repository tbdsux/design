"use client"

import * as React from "react"

import { IconPlaceholder } from "@/components/icon-placeholder"
import { useControllableState } from "@/registry/default/hooks/use-controllable-state"
import { Button } from "@/registry/default/ui/button"

// A component that works with or without a parent holding its value.
function Counter({
  value,
  defaultValue = 0,
  onValueChange,
  label,
}: {
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  label: string
}) {
  const [count, setCount] = useControllableState({
    value,
    defaultValue,
    onChange: onValueChange,
  })

  return (
    <div className="flex items-center gap-3">
      <span className="w-28 text-sm">{label}</span>
      <Button
        variant="outline"
        size="icon-sm"
        aria-label={`Decrease ${label}`}
        onClick={() => setCount(count - 1)}
      >
        <IconPlaceholder
          lucide="MinusIcon"
          tabler="IconMinus"
          hugeicons="MinusSignIcon"
          phosphor="MinusIcon"
          remixicon="RiSubtractLine"
          aria-hidden="true"
        />
      </Button>
      <span className="w-6 text-center text-sm tabular-nums" aria-live="polite">
        {count}
      </span>
      <Button
        variant="outline"
        size="icon-sm"
        aria-label={`Increase ${label}`}
        onClick={() => setCount(count + 1)}
      >
        <IconPlaceholder
          lucide="PlusIcon"
          tabler="IconPlus"
          hugeicons="PlusSignIcon"
          phosphor="PlusIcon"
          remixicon="RiAddLine"
          aria-hidden="true"
        />
      </Button>
    </div>
  )
}

export default function UseControllableStateDemo() {
  const [adults, setAdults] = React.useState(2)

  return (
    <div className="flex flex-col gap-4">
      <Counter label="Uncontrolled" defaultValue={1} />
      <Counter label="Controlled" value={adults} onValueChange={setAdults} />
      <p className="text-sm text-muted-foreground">
        The parent holds the controlled count: {adults}
      </p>
    </div>
  )
}

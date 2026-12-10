"use client"

import * as React from "react"

import { Checkbox } from "@/registry/default/ui/checkbox"
import { Label } from "@/registry/default/ui/label"

const toppings = ["Cheese", "Mushrooms", "Olives"]

export default function CheckboxIndeterminate() {
  const [selected, setSelected] = React.useState(["Cheese"])
  const all = selected.length === toppings.length

  return (
    <div className="flex flex-col gap-3">
      <Label>
        <Checkbox
          checked={all}
          indeterminate={selected.length > 0 && !all}
          onCheckedChange={(checked) => setSelected(checked ? toppings : [])}
        />
        All toppings
      </Label>
      <div className="flex flex-col gap-3 pl-6">
        {toppings.map((topping) => (
          <Label key={topping}>
            <Checkbox
              checked={selected.includes(topping)}
              onCheckedChange={(checked) =>
                setSelected((prev) =>
                  checked ? [...prev, topping] : prev.filter((t) => t !== topping)
                )
              }
            />
            {topping}
          </Label>
        ))}
      </div>
    </div>
  )
}

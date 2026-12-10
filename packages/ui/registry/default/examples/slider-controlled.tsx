"use client"

import * as React from "react"

import { Field, FieldLabel } from "@/registry/default/ui/field"
import { Slider } from "@/registry/default/ui/slider"

export default function SliderControlled() {
  const [value, setValue] = React.useState([0.3, 0.7])

  return (
    <Field className="mx-auto max-w-xs">
      <div className="flex items-center justify-between gap-2">
        <FieldLabel id="slider-temperature-label">Temperature</FieldLabel>
        <span className="text-sm text-muted-foreground">
          {value.join(", ")}
        </span>
      </div>
      <Slider
        aria-labelledby="slider-temperature-label"
        value={value}
        onValueChange={(value) => setValue(value as number[])}
        min={0}
        max={1}
        step={0.1}
      />
    </Field>
  )
}

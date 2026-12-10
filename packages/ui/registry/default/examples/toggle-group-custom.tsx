"use client"

import * as React from "react"

import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/registry/default/ui/field"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/registry/default/ui/toggle-group"

const weights = [
  { value: "light", label: "Light", className: "font-light" },
  { value: "normal", label: "Normal", className: "font-normal" },
  { value: "medium", label: "Medium", className: "font-medium" },
  { value: "bold", label: "Bold", className: "font-bold" },
]

export default function ToggleGroupCustom() {
  const [fontWeight, setFontWeight] = React.useState("normal")

  return (
    <Field className="w-fit">
      <FieldLabel id="toggle-group-font-weight-label">Font weight</FieldLabel>
      <ToggleGroup
        aria-labelledby="toggle-group-font-weight-label"
        value={[fontWeight]}
        // Ignore the empty value from unpressing the current item.
        onValueChange={(value) => value[0] && setFontWeight(value[0])}
        variant="outline"
        size="lg"
      >
        {weights.map((weight) => (
          <ToggleGroupItem
            key={weight.value}
            value={weight.value}
            aria-label={weight.label}
            className="flex size-16 flex-col items-center justify-center rounded-xl"
          >
            <span className={`text-2xl leading-none ${weight.className}`}>
              Aa
            </span>
            <span className="text-xs text-muted-foreground">
              {weight.label}
            </span>
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
      <FieldDescription>
        Use{" "}
        <code className="rounded-md bg-muted px-1 py-0.5 font-mono">
          font-{fontWeight}
        </code>{" "}
        to set the font weight.
      </FieldDescription>
    </Field>
  )
}

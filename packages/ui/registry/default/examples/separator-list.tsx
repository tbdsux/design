import { Fragment } from "react"

import { Separator } from "@/registry/default/ui/separator"

const rows = [
  { label: "Plan", value: "Pro" },
  { label: "Seats", value: "12 of 20" },
  { label: "Renews", value: "March 1" },
]

export default function SeparatorList() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-3 text-sm">
      {rows.map((row, index) => (
        <Fragment key={row.label}>
          {index > 0 && <Separator />}
          <div className="flex justify-between">
            <span>{row.label}</span>
            <span className="text-muted-foreground">{row.value}</span>
          </div>
        </Fragment>
      ))}
    </div>
  )
}

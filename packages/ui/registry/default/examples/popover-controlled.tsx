"use client"

import * as React from "react"

import { Button } from "@/registry/default/ui/button"
import { Input } from "@/registry/default/ui/input"
import { Label } from "@/registry/default/ui/label"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/registry/default/ui/popover"

export default function PopoverControlled() {
  const [open, setOpen] = React.useState(false)
  const [label, setLabel] = React.useState("Bug")

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger render={<Button variant="outline" />}>
        Label: {label}
      </PopoverTrigger>
      <PopoverContent className="w-64">
        <form
          className="grid gap-2.5"
          onSubmit={(event) => {
            event.preventDefault()
            setLabel(String(new FormData(event.currentTarget).get("label")))
            setOpen(false)
          }}
        >
          <PopoverHeader>
            <PopoverTitle>Edit label</PopoverTitle>
            <PopoverDescription>Press Enter to save.</PopoverDescription>
          </PopoverHeader>
          <Label htmlFor="popover-label" className="sr-only">
            Label
          </Label>
          <Input
            id="popover-label"
            name="label"
            defaultValue={label}
            required
          />
          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" size="sm">
              Save
            </Button>
          </div>
        </form>
      </PopoverContent>
    </Popover>
  )
}

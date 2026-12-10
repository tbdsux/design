"use client"

import * as React from "react"

import { IconPlaceholder } from "@/components/icon-placeholder"
import { Button } from "@/registry/default/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/default/ui/card"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/registry/default/ui/collapsible"
import { Field, FieldGroup, FieldLabel } from "@/registry/default/ui/field"
import { Input } from "@/registry/default/ui/input"

function Corner({ id, label }: { id: string; label: string }) {
  return (
    <Field>
      <FieldLabel htmlFor={id} className="sr-only">
        {label}
      </FieldLabel>
      <Input id={id} placeholder="0" defaultValue={0} />
    </Field>
  )
}

export default function CollapsibleSettings() {
  const [isOpen, setIsOpen] = React.useState(false)

  return (
    <Card className="w-full max-w-xs" size="sm">
      <CardHeader>
        <CardTitle>Radius</CardTitle>
        <CardDescription>Set the corner radius of the element.</CardDescription>
      </CardHeader>
      <CardContent>
        <Collapsible
          open={isOpen}
          onOpenChange={setIsOpen}
          className="flex items-start gap-2"
        >
          <FieldGroup className="grid w-full grid-cols-2 gap-2">
            <Corner id="radius-top-left" label="Top left radius" />
            <Corner id="radius-top-right" label="Top right radius" />
            <CollapsibleContent className="col-span-full grid grid-cols-subgrid gap-2">
              <Corner id="radius-bottom-left" label="Bottom left radius" />
              <Corner id="radius-bottom-right" label="Bottom right radius" />
            </CollapsibleContent>
          </FieldGroup>
          <CollapsibleTrigger
            render={<Button variant="outline" size="icon" />}
            aria-label="Show all corners"
          >
            {isOpen ? (
              <IconPlaceholder
                lucide="MinimizeIcon"
                tabler="IconMinimize"
                hugeicons="Minimize01Icon"
                phosphor="CornersInIcon"
                remixicon="RiFullscreenExitLine"
                aria-hidden="true"
              />
            ) : (
              <IconPlaceholder
                lucide="MaximizeIcon"
                tabler="IconMaximize"
                hugeicons="Maximize01Icon"
                phosphor="CornersOutIcon"
                remixicon="RiFullscreenLine"
                aria-hidden="true"
              />
            )}
          </CollapsibleTrigger>
        </Collapsible>
      </CardContent>
    </Card>
  )
}

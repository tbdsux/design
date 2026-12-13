"use client"

import * as React from "react"

import { SaveBar } from "@/registry/default/ui/save-bar"
import { Button } from "@/registry/default/ui/button"
import { Field, FieldGroup, FieldLabel } from "@/registry/default/ui/field"
import { Input } from "@/registry/default/ui/input"
import { Switch } from "@/registry/default/ui/switch"

const initial = { name: "Ada", status: true, sounds: false }

export default function SaveBarDemo() {
  const [saved, setSaved] = React.useState(initial)
  const [draft, setDraft] = React.useState(initial)
  const dirty = (Object.keys(saved) as (keyof typeof saved)[]).some(
    (key) => saved[key] !== draft[key]
  )

  return (
    <div className="relative w-full max-w-md pb-28">
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="save-bar-name">Display name</FieldLabel>
          <Input
            id="save-bar-name"
            value={draft.name}
            onChange={(event) =>
              setDraft({ ...draft, name: event.target.value })
            }
          />
        </Field>
        <Field orientation="horizontal">
          <FieldLabel htmlFor="save-bar-status">Show online status</FieldLabel>
          <Switch
            id="save-bar-status"
            checked={draft.status}
            onCheckedChange={(status) => setDraft({ ...draft, status })}
          />
        </Field>
        <Field orientation="horizontal">
          <FieldLabel htmlFor="save-bar-sounds">Play sounds</FieldLabel>
          <Switch
            id="save-bar-sounds"
            checked={draft.sounds}
            onCheckedChange={(sounds) => setDraft({ ...draft, sounds })}
          />
        </Field>
      </FieldGroup>
      <SaveBar open={dirty} className="absolute inset-x-0 bottom-0">
        <p>Careful, you have unsaved changes!</p>
        <Button variant="ghost" onClick={() => setDraft(saved)}>
          Reset
        </Button>
        <Button onClick={() => setSaved(draft)}>Save changes</Button>
      </SaveBar>
    </div>
  )
}

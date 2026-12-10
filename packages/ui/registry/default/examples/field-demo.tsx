"use client"

import { useState } from "react"

import { Button } from "@/registry/default/ui/button"
import { Checkbox } from "@/registry/default/ui/checkbox"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "@/registry/default/ui/field"
import { Form } from "@/registry/default/ui/form"
import { Input } from "@/registry/default/ui/input"
import { Switch } from "@/registry/default/ui/switch"
import { Textarea } from "@/registry/default/ui/textarea"

export default function FieldDemo() {
  const [values, setValues] = useState<Record<string, unknown> | null>(null)

  return (
    <Form
      className="max-w-md"
      onFormSubmit={(formValues) => setValues(formValues)}
    >
      <FieldGroup>
        <FieldSet>
          <FieldLegend>Profile</FieldLegend>
          <FieldDescription>This appears on your public page.</FieldDescription>
          <FieldGroup>
            <Field name="name">
              <FieldLabel>Name</FieldLabel>
              <Input required placeholder="Ada Lovelace" />
              <FieldError />
            </Field>
            <Field
              name="username"
              validate={(value) =>
                value === "admin" ? "This username is already taken." : null
              }
            >
              <FieldLabel>Username</FieldLabel>
              <Input required minLength={3} defaultValue="admin" />
              <FieldError />
            </Field>
            <Field name="bio">
              <FieldLabel>Bio</FieldLabel>
              <Textarea
                maxLength={160}
                placeholder="Tell us a little about yourself"
              />
              <FieldDescription>Up to 160 characters.</FieldDescription>
            </Field>
          </FieldGroup>
        </FieldSet>
        <FieldSeparator />
        <FieldSet>
          <FieldLegend>Preferences</FieldLegend>
          <FieldGroup>
            <Field name="updates" orientation="horizontal">
              <Checkbox defaultChecked />
              <FieldContent>
                <FieldLabel>Product updates</FieldLabel>
                <FieldDescription>
                  A short email when we ship something new.
                </FieldDescription>
              </FieldContent>
            </Field>
            <Field name="public" orientation="horizontal">
              <FieldLabel>Public profile</FieldLabel>
              <Switch />
            </Field>
          </FieldGroup>
        </FieldSet>
        <Field orientation="horizontal">
          <Button type="submit">Save</Button>
          <Button type="reset" variant="outline">
            Reset
          </Button>
        </Field>
      </FieldGroup>
      {values && (
        <pre role="status" className="rounded-lg bg-muted p-4 text-xs">
          {JSON.stringify(values, null, 2)}
        </pre>
      )}
    </Form>
  )
}

"use client"

import { useId } from "react"
import { toast } from "sonner"

import { Button } from "@/registry/default/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/default/ui/card"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
} from "@/registry/default/ui/field"
import { Form } from "@/registry/default/ui/form"
import { RadioGroup, RadioGroupItem } from "@/registry/default/ui/radio-group"
import { Switch } from "@/registry/default/ui/switch"

const emails = [
  {
    name: "comments",
    label: "Comments",
    description: "When someone replies to you or comments on your work.",
    on: true,
  },
  {
    name: "mentions",
    label: "Mentions",
    description: "When someone mentions you by name.",
    on: true,
  },
  {
    name: "updates",
    label: "Product updates",
    description: "A short email when we ship something new.",
    on: false,
  },
]

const push = [
  { value: "all", label: "Every new message" },
  { value: "mentions", label: "Direct messages and mentions" },
  { value: "none", label: "Nothing" },
]

export function Notifications01() {
  const id = useId()

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="text-lg">Notifications</CardTitle>
        <CardDescription>Choose what you hear about, and where.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form onFormSubmit={() => toast("Your notification settings are saved.")}>
          <FieldGroup>
            <FieldSet>
              <FieldLegend variant="label">Email me about</FieldLegend>
              <FieldGroup>
                {emails.map((email) => (
                  <Field
                    key={email.name}
                    name={email.name}
                    orientation="horizontal"
                  >
                    <FieldContent>
                      <FieldLabel>{email.label}</FieldLabel>
                      <FieldDescription>{email.description}</FieldDescription>
                    </FieldContent>
                    <Switch defaultChecked={email.on} />
                  </Field>
                ))}
              </FieldGroup>
            </FieldSet>
            <FieldSeparator />
            <FieldSet>
              <FieldLegend variant="label">Push notifications</FieldLegend>
              <RadioGroup name="push" defaultValue="mentions">
                {push.map((option) => (
                  <Field key={option.value} orientation="horizontal">
                    <RadioGroupItem
                      value={option.value}
                      id={`${id}-${option.value}`}
                    />
                    <FieldLabel
                      htmlFor={`${id}-${option.value}`}
                      className="font-normal"
                    >
                      {option.label}
                    </FieldLabel>
                  </Field>
                ))}
              </RadioGroup>
            </FieldSet>
            <Button type="submit" className="self-start">
              Save
            </Button>
          </FieldGroup>
        </Form>
      </CardContent>
    </Card>
  )
}

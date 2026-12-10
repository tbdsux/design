"use client"

import { useState } from "react"
import { Field, Form, useForm } from "@formisch/react"
import * as v from "valibot"

import { Button } from "@/registry/default/ui/button"
import { Checkbox } from "@/registry/default/ui/checkbox"
import {
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  Field as UIField,
} from "@/registry/default/ui/field"
import { Input } from "@/registry/default/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/default/ui/select"
import { Switch } from "@/registry/default/ui/switch"
import { Textarea } from "@/registry/default/ui/textarea"

const roles = [
  { label: "Developer", value: "developer" },
  { label: "Designer", value: "designer" },
  { label: "Manager", value: "manager" },
]

const FormSchema = v.object({
  name: v.pipe(
    v.string(),
    v.minLength(2, "Name must be at least 2 characters.")
  ),
  bio: v.pipe(
    v.string(),
    v.minLength(10, "Bio must be at least 10 characters."),
    v.maxLength(160, "Bio must be at most 160 characters.")
  ),
  role: v.pipe(v.string(), v.nonEmpty("Select a role.")),
  terms: v.pipe(v.boolean(), v.value(true, "You must accept the terms.")),
  notifications: v.boolean(),
})

type FormValues = v.InferOutput<typeof FormSchema>

const toErrors = (errors: string[] | null) =>
  errors?.map((message) => ({ message }))

export function FormFormisch() {
  const [submitted, setSubmitted] = useState<FormValues | null>(null)

  const form = useForm({
    schema: FormSchema,
    initialInput: {
      name: "",
      bio: "",
      role: "",
      terms: false,
      notifications: false,
    },
  })

  return (
    <Form
      of={form}
      onSubmit={(output) => setSubmitted(output)}
      className="flex w-full max-w-md flex-col gap-6"
    >
      <FieldGroup>
        <Field of={form} path={["name"]}>
          {(field) => (
            <UIField invalid={field.errors !== null}>
              <FieldLabel>Name</FieldLabel>
              <Input
                {...field.props}
                value={field.input ?? ""}
                placeholder="Ada Lovelace"
              />
              <FieldError errors={toErrors(field.errors)} />
            </UIField>
          )}
        </Field>
        <Field of={form} path={["bio"]}>
          {(field) => (
            <UIField invalid={field.errors !== null}>
              <FieldLabel>Bio</FieldLabel>
              <Textarea
                {...field.props}
                value={field.input ?? ""}
                placeholder="Tell us a little about yourself"
              />
              <FieldError errors={toErrors(field.errors)} />
            </UIField>
          )}
        </Field>
        <Field of={form} path={["role"]}>
          {(field) => (
            <UIField invalid={field.errors !== null}>
              <FieldLabel>Role</FieldLabel>
              <Select
                name={field.props.name}
                inputRef={field.props.ref}
                items={roles}
                value={field.input ?? null}
                onValueChange={(value) => field.onChange(value ?? undefined)}
              >
                <SelectTrigger
                  autoFocus={field.props.autoFocus}
                  onFocus={field.props.onFocus}
                  onBlur={field.props.onBlur}
                  className="w-full"
                >
                  <SelectValue placeholder="Select a role" />
                </SelectTrigger>
                <SelectContent>
                  {roles.map((role) => (
                    <SelectItem key={role.value} value={role.value}>
                      {role.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FieldError errors={toErrors(field.errors)} />
            </UIField>
          )}
        </Field>
        <Field of={form} path={["terms"]}>
          {(field) => (
            <UIField orientation="horizontal" invalid={field.errors !== null}>
              <Checkbox
                name={field.props.name}
                inputRef={field.props.ref}
                autoFocus={field.props.autoFocus}
                onFocus={field.props.onFocus}
                onBlur={field.props.onBlur}
                checked={field.input ?? false}
                onCheckedChange={(checked) => field.onChange(checked)}
              />
              <FieldContent>
                <FieldLabel>Accept terms and conditions</FieldLabel>
                <FieldError errors={toErrors(field.errors)} />
              </FieldContent>
            </UIField>
          )}
        </Field>
        <Field of={form} path={["notifications"]}>
          {(field) => (
            <UIField orientation="horizontal">
              <FieldContent>
                <FieldLabel>Email notifications</FieldLabel>
                <FieldDescription>
                  Get an email when someone mentions you.
                </FieldDescription>
              </FieldContent>
              <Switch
                name={field.props.name}
                inputRef={field.props.ref}
                onFocus={field.props.onFocus}
                onBlur={field.props.onBlur}
                checked={field.input ?? false}
                onCheckedChange={(checked) => field.onChange(checked)}
              />
            </UIField>
          )}
        </Field>
        <UIField orientation="horizontal">
          <Button type="submit">Submit</Button>
        </UIField>
      </FieldGroup>
      {submitted && (
        <pre role="status" className="rounded-lg bg-muted p-4 text-xs">
          {JSON.stringify(submitted, null, 2)}
        </pre>
      )}
    </Form>
  )
}

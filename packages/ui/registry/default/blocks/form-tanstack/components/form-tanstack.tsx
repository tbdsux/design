"use client"

import { useState } from "react"
import { useForm } from "@tanstack/react-form"
import { z } from "zod"

import { Button } from "@/registry/default/ui/button"
import { Checkbox } from "@/registry/default/ui/checkbox"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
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

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  bio: z
    .string()
    .min(10, "Bio must be at least 10 characters.")
    .max(160, "Bio must be at most 160 characters."),
  role: z.string().min(1, "Select a role."),
  terms: z.boolean().refine((value) => value, "You must accept the terms."),
  notifications: z.boolean(),
})

type FormValues = z.infer<typeof formSchema>

export function FormTanstack() {
  const [submitted, setSubmitted] = useState<FormValues | null>(null)

  const form = useForm({
    defaultValues: {
      name: "",
      bio: "",
      role: "",
      terms: false,
      notifications: false,
    },
    validators: { onSubmit: formSchema },
    onSubmit: ({ value }) => setSubmitted(value),
  })

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        form.handleSubmit()
      }}
      noValidate
      className="flex w-full max-w-md flex-col gap-6"
    >
      <FieldGroup>
        <form.Field name="name">
          {(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid
            return (
              <Field
                name={field.name}
                invalid={isInvalid}
                touched={field.state.meta.isTouched}
                dirty={field.state.meta.isDirty}
              >
                <FieldLabel>Name</FieldLabel>
                <Input
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(event) => field.handleChange(event.target.value)}
                  placeholder="Ada Lovelace"
                />
                <FieldError errors={field.state.meta.errors} />
              </Field>
            )
          }}
        </form.Field>
        <form.Field name="bio">
          {(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid
            return (
              <Field
                name={field.name}
                invalid={isInvalid}
                touched={field.state.meta.isTouched}
                dirty={field.state.meta.isDirty}
              >
                <FieldLabel>Bio</FieldLabel>
                <Textarea
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(event) => field.handleChange(event.target.value)}
                  placeholder="Tell us a little about yourself"
                />
                <FieldError errors={field.state.meta.errors} />
              </Field>
            )
          }}
        </form.Field>
        <form.Field name="role">
          {(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid
            return (
              <Field
                name={field.name}
                invalid={isInvalid}
                touched={field.state.meta.isTouched}
                dirty={field.state.meta.isDirty}
              >
                <FieldLabel>Role</FieldLabel>
                <Select
                  name={field.name}
                  items={roles}
                  value={field.state.value}
                  onValueChange={(value) => field.handleChange(value ?? "")}
                >
                  <SelectTrigger onBlur={field.handleBlur} className="w-full">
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
                <FieldError errors={field.state.meta.errors} />
              </Field>
            )
          }}
        </form.Field>
        <form.Field name="terms">
          {(field) => {
            const isInvalid =
              field.state.meta.isTouched && !field.state.meta.isValid
            return (
              <Field
                name={field.name}
                orientation="horizontal"
                invalid={isInvalid}
                touched={field.state.meta.isTouched}
                dirty={field.state.meta.isDirty}
              >
                <Checkbox
                  name={field.name}
                  checked={field.state.value}
                  onCheckedChange={(checked) => field.handleChange(checked)}
                  onBlur={field.handleBlur}
                />
                <FieldContent>
                  <FieldLabel>Accept terms and conditions</FieldLabel>
                  <FieldError errors={field.state.meta.errors} />
                </FieldContent>
              </Field>
            )
          }}
        </form.Field>
        <form.Field name="notifications">
          {(field) => (
            <Field orientation="horizontal">
              <FieldContent>
                <FieldLabel>Email notifications</FieldLabel>
                <FieldDescription>
                  Get an email when someone mentions you.
                </FieldDescription>
              </FieldContent>
              <Switch
                name={field.name}
                checked={field.state.value}
                onCheckedChange={(checked) => field.handleChange(checked)}
                onBlur={field.handleBlur}
              />
            </Field>
          )}
        </form.Field>
        <Field orientation="horizontal">
          <Button type="submit">Submit</Button>
        </Field>
      </FieldGroup>
      {submitted && (
        <pre role="status" className="rounded-lg bg-muted p-4 text-xs">
          {JSON.stringify(submitted, null, 2)}
        </pre>
      )}
    </form>
  )
}

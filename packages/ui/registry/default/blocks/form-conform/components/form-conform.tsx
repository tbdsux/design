"use client"

import { useState } from "react"
import {
  getFormProps,
  getInputProps,
  getTextareaProps,
  useForm,
  useInputControl,
} from "@conform-to/react"
import { getZodConstraint, parseWithZod } from "@conform-to/zod/v4"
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

// Conform reads native FormData: empty fields arrive as undefined and a
// checked box as "on", which parseWithZod coerces to true.
const formSchema = z.object({
  name: z
    .string({ error: "Name must be at least 2 characters." })
    .min(2, "Name must be at least 2 characters."),
  bio: z
    .string({ error: "Bio must be at least 10 characters." })
    .min(10, "Bio must be at least 10 characters.")
    .max(160, "Bio must be at most 160 characters."),
  role: z.string({ error: "Select a role." }),
  terms: z.literal(true, { error: "You must accept the terms." }),
  notifications: z.boolean().default(false),
})

type FormValues = z.infer<typeof formSchema>

const toErrors = (errors?: string[]) => errors?.map((message) => ({ message }))

export function FormConform() {
  const [submitted, setSubmitted] = useState<FormValues | null>(null)

  const [form, fields] = useForm({
    constraint: getZodConstraint(formSchema),
    shouldValidate: "onBlur",
    shouldRevalidate: "onInput",
    onValidate({ formData }) {
      return parseWithZod(formData, { schema: formSchema })
    },
    onSubmit(event, { submission }) {
      event.preventDefault()
      if (submission?.status === "success") setSubmitted(submission.value)
    },
  })

  // Base UI controls aren't native inputs, so Conform drives them through
  // useInputControl and keeps a hidden input in the form for FormData.
  const role = useInputControl(fields.role)
  const terms = useInputControl(fields.terms)
  const notifications = useInputControl(fields.notifications)

  return (
    <form
      {...getFormProps(form)}
      className="flex w-full max-w-md flex-col gap-6"
    >
      <FieldGroup>
        <Field invalid={!fields.name.valid}>
          <FieldLabel htmlFor={fields.name.id}>Name</FieldLabel>
          <Input
            {...getInputProps(fields.name, { type: "text" })}
            placeholder="Ada Lovelace"
          />
          <FieldError
            id={fields.name.errorId}
            errors={toErrors(fields.name.errors)}
          />
        </Field>
        <Field invalid={!fields.bio.valid}>
          <FieldLabel htmlFor={fields.bio.id}>Bio</FieldLabel>
          <Textarea
            {...getTextareaProps(fields.bio)}
            placeholder="Tell us a little about yourself"
          />
          <FieldError
            id={fields.bio.errorId}
            errors={toErrors(fields.bio.errors)}
          />
        </Field>
        <Field invalid={!fields.role.valid}>
          <FieldLabel htmlFor={fields.role.id}>Role</FieldLabel>
          <Select
            items={roles}
            value={role.value ?? null}
            onValueChange={(value) => role.change(value ?? "")}
          >
            <SelectTrigger
              id={fields.role.id}
              onBlur={role.blur}
              className="w-full"
            >
              <SelectValue placeholder="Select a role" />
            </SelectTrigger>
            <SelectContent>
              {roles.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FieldError
            id={fields.role.errorId}
            errors={toErrors(fields.role.errors)}
          />
        </Field>
        <Field orientation="horizontal" invalid={!fields.terms.valid}>
          <Checkbox
            id={fields.terms.id}
            checked={terms.value === "on"}
            onCheckedChange={(checked) => terms.change(checked ? "on" : "")}
            onBlur={terms.blur}
          />
          <FieldContent>
            <FieldLabel htmlFor={fields.terms.id}>
              Accept terms and conditions
            </FieldLabel>
            <FieldError
              id={fields.terms.errorId}
              errors={toErrors(fields.terms.errors)}
            />
          </FieldContent>
        </Field>
        <Field orientation="horizontal">
          <FieldContent>
            <FieldLabel htmlFor={fields.notifications.id}>
              Email notifications
            </FieldLabel>
            <FieldDescription>
              Get an email when someone mentions you.
            </FieldDescription>
          </FieldContent>
          <Switch
            id={fields.notifications.id}
            checked={notifications.value === "on"}
            onCheckedChange={(checked) =>
              notifications.change(checked ? "on" : "")
            }
            onBlur={notifications.blur}
          />
        </Field>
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

"use client"

import { toast } from "sonner"

import { Button } from "@/registry/default/ui/button"
import { Field, FieldError, FieldLabel } from "@/registry/default/ui/field"
import { Form } from "@/registry/default/ui/form"
import { Input } from "@/registry/default/ui/input"

export function Cta01() {
  return (
    <div className="flex w-full max-w-5xl flex-col items-center gap-6 rounded-2xl bg-muted px-6 py-12 text-center sm:px-12">
      <div className="flex flex-col items-center gap-2">
        <h2 className="font-heading text-3xl font-semibold tracking-tight text-balance">
          Start building with Acme today
        </h2>
        <p className="max-w-xl text-pretty text-muted-foreground">
          Get product news, guides and early access to new features. One email a
          month.
        </p>
      </div>
      {/* Add the email to your mailing list here. */}
      <Form
        onFormSubmit={() =>
          toast("Thanks for signing up. Check your inbox to confirm.")
        }
        className="max-w-md"
      >
        <Field name="email">
          <FieldLabel className="sr-only">Email</FieldLabel>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Input
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              className="bg-background"
            />
            <Button type="submit">Get started</Button>
          </div>
          <FieldError className="text-start" />
        </Field>
      </Form>
      <p className="text-xs text-muted-foreground">
        No spam. Unsubscribe at any time.
      </p>
    </div>
  )
}

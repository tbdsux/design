"use client"

import { useState } from "react"

import { Button } from "@/registry/default/ui/button"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/registry/default/ui/field"
import { Form } from "@/registry/default/ui/form"
import { Input } from "@/registry/default/ui/input"

// Stands in for a server action that returns errors by field name.
async function redeem(code: string): Promise<Record<string, string>> {
  await new Promise((resolve) => setTimeout(resolve, 600))
  return code.toUpperCase() === "WELCOME"
    ? {}
    : { promoCode: "This promo code has expired." }
}

export default function FormDemo() {
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [pending, setPending] = useState(false)
  const [redeemed, setRedeemed] = useState(false)

  return (
    <Form
      className="max-w-xs"
      errors={errors}
      onFormSubmit={async ({ promoCode }) => {
        setPending(true)
        const serverErrors = await redeem(promoCode)
        setErrors(serverErrors)
        setRedeemed(!serverErrors.promoCode)
        setPending(false)
      }}
    >
      <Field name="promoCode">
        <FieldLabel>Promo code</FieldLabel>
        <Input required placeholder="WELCOME" />
        <FieldDescription>Any code but WELCOME has expired.</FieldDescription>
        <FieldError />
      </Field>
      <Button type="submit" disabled={pending} className="self-start">
        {pending ? "Checking…" : "Redeem"}
      </Button>
      {redeemed && (
        <p role="status" className="text-sm text-muted-foreground">
          Code applied.
        </p>
      )}
    </Form>
  )
}

"use client"

import { useState } from "react"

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
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/registry/default/ui/field"
import { Form } from "@/registry/default/ui/form"
import { Input } from "@/registry/default/ui/input"

export function ForgotPassword01() {
  const [email, setEmail] = useState<string>()

  return (
    <Card className="w-full max-w-sm">
      {/* Stays mounted across both states, so screen readers announce the swap. */}
      <CardHeader aria-live="polite">
        <CardTitle className="text-lg">
          {email ? "Check your email" : "Forgot your password?"}
        </CardTitle>
        <CardDescription>
          {email ? (
            <>
              If an account exists for{" "}
              <span className="font-medium text-foreground">{email}</span>, we
              sent a link to reset your password.
            </>
          ) : (
            "Enter your email and we'll send you a link to reset it."
          )}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {email ? (
          <FieldGroup>
            {/* Put your resend call here. */}
            <Button type="button" variant="outline">
              Resend email
            </Button>
            <FieldDescription className="text-center">
              <a href="#">Back to log in</a>
            </FieldDescription>
          </FieldGroup>
        ) : (
          // Put your reset-email call here. The reply reads the same either way, so it doesn't reveal who has an account.
          <Form onFormSubmit={(values) => setEmail(String(values.email))}>
            <FieldGroup>
              <Field name="email">
                <FieldLabel>Email</FieldLabel>
                <Input
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                />
                <FieldError />
              </Field>
              <Button type="submit">Send reset link</Button>
              <FieldDescription className="text-center">
                Remembered it? <a href="#">Log in</a>
              </FieldDescription>
            </FieldGroup>
          </Form>
        )}
      </CardContent>
    </Card>
  )
}

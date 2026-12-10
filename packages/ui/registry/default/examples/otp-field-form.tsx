"use client"

import * as React from "react"

import { IconPlaceholder } from "@/components/icon-placeholder"
import { Button } from "@/registry/default/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/default/ui/card"
import {
  Field,
  FieldDescription,
  FieldLabel,
} from "@/registry/default/ui/field"
import {
  OTPField,
  OTPFieldGroup,
  OTPFieldSeparator,
  OTPFieldSlot,
} from "@/registry/default/ui/otp-field"

export default function OTPFieldForm() {
  const [submitted, setSubmitted] = React.useState<string | null>(null)

  return (
    <Card className="mx-auto w-full max-w-md">
      <form
        className="contents"
        onSubmit={(event) => {
          event.preventDefault()
          const code = new FormData(event.currentTarget).get("code")
          setSubmitted(String(code))
        }}
      >
        <CardHeader>
          <CardTitle>Verify your login</CardTitle>
          <CardDescription>
            Enter the verification code we sent to your email address:{" "}
            <span className="font-medium">m@example.com</span>.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Field>
            <div className="flex items-center justify-between">
              <FieldLabel htmlFor="otp-field-form-code">
                Verification code
              </FieldLabel>
              <Button type="button" variant="outline" size="xs">
                <IconPlaceholder
                  lucide="RefreshCwIcon"
                  tabler="IconRefresh"
                  hugeicons="RefreshIcon"
                  phosphor="ArrowsClockwiseIcon"
                  remixicon="RiRefreshLine"
                  aria-hidden="true"
                />
                Resend code
              </Button>
            </div>
            <OTPField id="otp-field-form-code" name="code" length={6} required>
              <OTPFieldGroup className="*:data-[slot=otp-field-slot]:h-12 *:data-[slot=otp-field-slot]:w-11 *:data-[slot=otp-field-slot]:text-xl">
                <OTPFieldSlot />
                <OTPFieldSlot />
                <OTPFieldSlot />
              </OTPFieldGroup>
              <OTPFieldSeparator className="mx-2" />
              <OTPFieldGroup className="*:data-[slot=otp-field-slot]:h-12 *:data-[slot=otp-field-slot]:w-11 *:data-[slot=otp-field-slot]:text-xl">
                <OTPFieldSlot />
                <OTPFieldSlot />
                <OTPFieldSlot />
              </OTPFieldGroup>
            </OTPField>
            <FieldDescription>
              <a href="#">I no longer have access to this email address.</a>
            </FieldDescription>
          </Field>
        </CardContent>
        <CardFooter>
          <Field>
            <Button type="submit" className="w-full">
              Verify
            </Button>
            {submitted && (
              <p className="text-sm text-muted-foreground">
                Submitted: <code>{submitted}</code>
              </p>
            )}
          </Field>
        </CardFooter>
      </form>
    </Card>
  )
}

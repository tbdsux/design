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
import { Checkbox } from "@/registry/default/ui/checkbox"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/registry/default/ui/field"
import { Form } from "@/registry/default/ui/form"
import { Input } from "@/registry/default/ui/input"
import {
  OTPField,
  OTPFieldGroup,
  OTPFieldSeparator,
  OTPFieldSlot,
} from "@/registry/default/ui/otp-field"

export function TwoFactor01() {
  const [recovery, setRecovery] = useState(false)

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle className="text-lg">Two-factor verification</CardTitle>
        <CardDescription aria-live="polite">
          {recovery
            ? "Enter one of the recovery codes you saved when you turned on two-factor."
            : "Enter the 6-digit code from your authenticator app."}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {/* Put your verify call here. */}
        <Form onFormSubmit={() => {}}>
          <FieldGroup>
            {/* Keys remount the Field, so one mode's error doesn't carry into the other. */}
            {recovery ? (
              <Field key="recovery" name="recoveryCode">
                <FieldLabel>Recovery code</FieldLabel>
                <Input
                  required
                  autoComplete="off"
                  spellCheck={false}
                  placeholder="xxxx-xxxx-xxxx"
                  className="font-mono"
                />
                <FieldError />
              </Field>
            ) : (
              <Field key="code" name="code">
                <FieldLabel>Verification code</FieldLabel>
                <OTPField length={6} required>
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
                <FieldError>Enter all 6 digits.</FieldError>
              </Field>
            )}
            <Field name="trustDevice" orientation="horizontal">
              <Checkbox />
              <FieldLabel className="font-normal">
                Trust this device for 30 days
              </FieldLabel>
            </Field>
            <Button type="submit">Verify</Button>
            <Button
              type="button"
              variant="link"
              onClick={() => setRecovery(!recovery)}
            >
              {recovery
                ? "Use your authenticator app instead"
                : "Use a recovery code instead"}
            </Button>
          </FieldGroup>
        </Form>
      </CardContent>
    </Card>
  )
}

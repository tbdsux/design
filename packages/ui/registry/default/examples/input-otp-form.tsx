"use client"

import * as React from "react"
import { REGEXP_ONLY_DIGITS } from "input-otp"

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
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/registry/default/ui/input-otp"

export default function InputOTPForm() {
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
              <FieldLabel htmlFor="input-otp-form-code">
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
            <InputOTP
              id="input-otp-form-code"
              name="code"
              maxLength={6}
              pattern={REGEXP_ONLY_DIGITS}
              required
            >
              <InputOTPGroup className="*:data-[slot=input-otp-slot]:h-12 *:data-[slot=input-otp-slot]:w-11 *:data-[slot=input-otp-slot]:text-xl">
                <InputOTPSlot index={0} />
                <InputOTPSlot index={1} />
                <InputOTPSlot index={2} />
              </InputOTPGroup>
              <InputOTPSeparator className="mx-2" />
              <InputOTPGroup className="*:data-[slot=input-otp-slot]:h-12 *:data-[slot=input-otp-slot]:w-11 *:data-[slot=input-otp-slot]:text-xl">
                <InputOTPSlot index={3} />
                <InputOTPSlot index={4} />
                <InputOTPSlot index={5} />
              </InputOTPGroup>
            </InputOTP>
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

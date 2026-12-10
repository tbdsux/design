"use client"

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
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/registry/default/ui/field"
import { Form } from "@/registry/default/ui/form"
import { Input } from "@/registry/default/ui/input"

export function Signup01() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle className="text-lg">Create an account</CardTitle>
        <CardDescription>Start your free 14-day trial.</CardDescription>
      </CardHeader>
      <CardContent>
        {/* Put your sign-up call here. Handling the submit keeps the password out of the URL. */}
        <Form onFormSubmit={() => {}}>
          <FieldGroup>
            <Field name="name">
              <FieldLabel>Name</FieldLabel>
              <Input required autoComplete="name" placeholder="Ada Lovelace" />
              <FieldError />
            </Field>
            <Field name="email">
              <FieldLabel>Work email</FieldLabel>
              <Input
                type="email"
                required
                autoComplete="email"
                placeholder="you@company.com"
              />
              <FieldError />
            </Field>
            <Field name="password">
              <FieldLabel>Password</FieldLabel>
              <Input
                type="password"
                required
                minLength={8}
                autoComplete="new-password"
              />
              <FieldDescription>At least 8 characters.</FieldDescription>
              <FieldError />
            </Field>
            <Field name="terms" orientation="horizontal">
              <Checkbox required />
              <FieldContent>
                <FieldLabel className="font-normal">
                  I agree to the Terms and Privacy Policy
                </FieldLabel>
                <FieldError />
              </FieldContent>
            </Field>
            <Button type="submit">Create account</Button>
            <FieldDescription className="text-center">
              Already have an account? <a href="#">Log in</a>
            </FieldDescription>
          </FieldGroup>
        </Form>
      </CardContent>
    </Card>
  )
}

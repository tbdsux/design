"use client"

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
  FieldSeparator,
} from "@/registry/default/ui/field"
import { Form } from "@/registry/default/ui/form"
import { Input } from "@/registry/default/ui/input"

export function Login01() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle className="text-lg">Welcome back</CardTitle>
        <CardDescription>Log in with your email and password.</CardDescription>
      </CardHeader>
      <CardContent>
        {/* Put your sign-in call here. Handling the submit keeps the password out of the URL. */}
        <Form onFormSubmit={() => {}}>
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
            <Field name="password">
              <div className="flex items-center">
                <FieldLabel>Password</FieldLabel>
                <a
                  href="#"
                  className="ms-auto text-sm underline-offset-4 hover:underline"
                >
                  Forgot password?
                </a>
              </div>
              <Input type="password" required autoComplete="current-password" />
              <FieldError />
            </Field>
            <Button type="submit">Log in</Button>
            <FieldSeparator className="*:data-[slot=field-separator-content]:bg-card">
              or
            </FieldSeparator>
            <Button type="button" variant="outline">
              Email me a login link
            </Button>
            <FieldDescription className="text-center">
              Don&apos;t have an account? <a href="#">Sign up</a>
            </FieldDescription>
          </FieldGroup>
        </Form>
      </CardContent>
    </Card>
  )
}

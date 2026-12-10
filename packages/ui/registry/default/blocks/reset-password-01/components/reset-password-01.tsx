"use client"

import { useId, useState } from "react"

import { IconPlaceholder } from "@/components/icon-placeholder"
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
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/registry/default/ui/input-group"

const requirements = [
  { label: "At least 8 characters", pattern: /.{8,}/ },
  { label: "One number", pattern: /\d/ },
  { label: "One uppercase letter", pattern: /[A-Z]/ },
  { label: "One symbol", pattern: /[^A-Za-z0-9]/ },
]

export function ResetPassword01() {
  const [password, setPassword] = useState("")
  const [visible, setVisible] = useState(false)
  const requirementsId = useId()

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle className="text-lg">Reset your password</CardTitle>
        <CardDescription>
          Choose a new password for your account.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {/* Put your reset call here, with the token from the emailed link. */}
        <Form onFormSubmit={() => {}}>
          <FieldGroup>
            <Field
              name="password"
              validate={(value) =>
                requirements.every((rule) => rule.pattern.test(String(value)))
                  ? null
                  : "Your password doesn't meet every requirement."
              }
            >
              <FieldLabel>New password</FieldLabel>
              <InputGroup>
                <InputGroupInput
                  type={visible ? "text" : "password"}
                  required
                  autoComplete="new-password"
                  aria-describedby={requirementsId}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                />
                <InputGroupAddon align="inline-end">
                  <InputGroupButton
                    size="icon-xs"
                    aria-label={visible ? "Hide passwords" : "Show passwords"}
                    onClick={() => setVisible(!visible)}
                  >
                    {visible ? (
                      <IconPlaceholder
                        lucide="EyeOffIcon"
                        tabler="IconEyeOff"
                        hugeicons="ViewOffIcon"
                        phosphor="EyeSlashIcon"
                        remixicon="RiEyeOffLine"
                        aria-hidden="true"
                      />
                    ) : (
                      <IconPlaceholder
                        lucide="EyeIcon"
                        tabler="IconEye"
                        hugeicons="ViewIcon"
                        phosphor="EyeIcon"
                        remixicon="RiEyeLine"
                        aria-hidden="true"
                      />
                    )}
                  </InputGroupButton>
                </InputGroupAddon>
              </InputGroup>
              {/* Polite and per item, so only a requirement that flips is read out. */}
              <ul
                id={requirementsId}
                aria-live="polite"
                className="flex flex-col gap-1.5 text-sm text-muted-foreground"
              >
                {requirements.map((rule) => {
                  const met = rule.pattern.test(password)
                  return (
                    <li
                      key={rule.label}
                      aria-atomic="true"
                      className="flex items-center gap-2"
                    >
                      {met ? (
                        <IconPlaceholder
                          lucide="CircleCheckIcon"
                          tabler="IconCircleCheck"
                          hugeicons="CheckmarkCircle02Icon"
                          phosphor="CheckCircleIcon"
                          remixicon="RiCheckboxCircleLine"
                          aria-hidden="true"
                          className="size-4 text-success"
                        />
                      ) : (
                        <IconPlaceholder
                          lucide="CircleIcon"
                          tabler="IconCircle"
                          hugeicons="CircleIcon"
                          phosphor="CircleIcon"
                          remixicon="RiCircleLine"
                          aria-hidden="true"
                          className="size-4"
                        />
                      )}
                      <span className="sr-only">
                        {met ? "Met:" : "Not met:"}
                      </span>
                      {rule.label}
                    </li>
                  )
                })}
              </ul>
              <FieldError />
            </Field>
            <Field
              name="confirm"
              validate={(value, values) =>
                value === values.password ? null : "Passwords don't match."
              }
            >
              <FieldLabel>Confirm password</FieldLabel>
              <Input
                type={visible ? "text" : "password"}
                required
                autoComplete="new-password"
              />
              <FieldError />
            </Field>
            <Button type="submit">Reset password</Button>
            <FieldDescription className="text-center">
              <a href="#">Back to log in</a>
            </FieldDescription>
          </FieldGroup>
        </Form>
      </CardContent>
    </Card>
  )
}

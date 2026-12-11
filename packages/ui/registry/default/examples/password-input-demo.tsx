"use client"

import * as React from "react"

import { Field, FieldLabel } from "@/registry/default/ui/field"
import {
  PasswordInput,
  PasswordStrength,
} from "@/registry/default/ui/password-input"

export default function PasswordInputDemo() {
  const [password, setPassword] = React.useState("")

  return (
    <Field className="max-w-sm">
      <FieldLabel htmlFor="password-input-demo">Password</FieldLabel>
      <PasswordInput
        id="password-input-demo"
        autoComplete="new-password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
      />
      <PasswordStrength value={password} />
    </Field>
  )
}

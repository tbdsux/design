"use client"

import * as React from "react"
import { PasswordFieldPreview as PasswordFieldPrimitive } from "@base-ui/react/password-field"
import { cn } from "cn"

import { IconPlaceholder } from "@/components/icon-placeholder"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/registry/default/ui/input-group"
import { Meter, MeterLabel, MeterValue } from "@/registry/default/ui/meter"

// Built on Base UI's Password Field, which is in preview: its API may change before it's stable.
function PasswordInput({
  className,
  size,
  id,
  disabled,
  revealed,
  defaultRevealed,
  onRevealedChange,
  ...props
}: Omit<React.ComponentProps<typeof InputGroupInput>, "type"> &
  Pick<
    PasswordFieldPrimitive.Root.Props,
    "revealed" | "defaultRevealed" | "onRevealedChange"
  >) {
  return (
    <PasswordFieldPrimitive.Root
      id={id}
      disabled={disabled}
      revealed={revealed}
      defaultRevealed={defaultRevealed}
      onRevealedChange={onRevealedChange}
    >
      <PasswordFieldPrimitive.Group
        render={
          <InputGroup
            data-slot="password-input"
            size={size}
            className={className}
          />
        }
      >
        <PasswordFieldPrimitive.Input render={<InputGroupInput />} {...props} />
        <InputGroupAddon align="inline-end">
          <PasswordFieldPrimitive.Toggle
            aria-label="Show password"
            render={<InputGroupButton size="icon-xs" />}
          >
            <PasswordFieldPrimitive.ToggleIndicator
              match="on"
              render={
                <IconPlaceholder
                  lucide="EyeOffIcon"
                  tabler="IconEyeOff"
                  hugeicons="ViewOffSlashIcon"
                  phosphor="EyeSlashIcon"
                  remixicon="RiEyeOffLine"
                />
              }
            />
            <PasswordFieldPrimitive.ToggleIndicator
              match="off"
              render={
                <IconPlaceholder
                  lucide="EyeIcon"
                  tabler="IconEye"
                  hugeicons="ViewIcon"
                  phosphor="EyeIcon"
                  remixicon="RiEyeLine"
                />
              }
            />
          </PasswordFieldPrimitive.Toggle>
        </InputGroupAddon>
      </PasswordFieldPrimitive.Group>
    </PasswordFieldPrimitive.Root>
  )
}

const strengthLabels = ["", "Weak", "Fair", "Good", "Strong"]

// A rough 0–4 score from length and character variety. It can't spot common
// passwords such as "Password1!"; check those on the server.
function getPasswordStrength(password: string) {
  if (!password) return 0
  const score = [
    password.length >= 8,
    password.length >= 12,
    /[a-z]/.test(password) && /[A-Z]/.test(password),
    /\d/.test(password),
    /[^a-zA-Z\d]/.test(password),
  ].filter(Boolean).length
  // Under 8 characters is weak, however varied.
  return password.length < 8 ? 1 : Math.min(score, 4)
}

function PasswordStrength({
  value,
  className,
  ...props
}: Omit<React.ComponentProps<typeof Meter>, "value" | "max" | "min"> & {
  /** The password to score. */
  value: string
}) {
  const score = getPasswordStrength(value)

  return (
    <Meter
      data-slot="password-strength"
      data-strength={score}
      value={score}
      max={4}
      getAriaValueText={() => strengthLabels[score] || "No password"}
      className={cn(
        "data-[strength=1]:**:data-[slot=meter-indicator]:bg-destructive data-[strength=2]:**:data-[slot=meter-indicator]:bg-warning data-[strength=3]:**:data-[slot=meter-indicator]:bg-success data-[strength=4]:**:data-[slot=meter-indicator]:bg-success",
        className
      )}
      {...props}
    >
      <MeterLabel>Password strength</MeterLabel>
      <MeterValue>{() => strengthLabels[score]}</MeterValue>
    </Meter>
  )
}

export { PasswordInput, PasswordStrength, getPasswordStrength }

"use client"

import { useState } from "react"

import { IconPlaceholder } from "@/components/icon-placeholder"
import { useCopyToClipboard } from "@/registry/default/hooks/use-copy-to-clipboard"
import { Badge } from "@/registry/default/ui/badge"
import { Button } from "@/registry/default/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/default/ui/card"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/registry/default/ui/dialog"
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
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/registry/default/ui/item"
import {
  OTPField,
  OTPFieldGroup,
  OTPFieldSlot,
} from "@/registry/default/ui/otp-field"
import { QRCode } from "@/registry/default/ui/qr-code"
import { Switch } from "@/registry/default/ui/switch"

// Your API makes the secret when setup starts; authenticator apps read it from this URL.
const secret = "JBSWY3DPEHPK3PXP"
const otpauthUrl = `otpauth://totp/Acme:ada@example.com?secret=${secret}&issuer=Acme`

const recoveryCodes = [
  "7h2k-9xqp",
  "m4tz-8wfa",
  "q9rn-2c6d",
  "b3ve-5jyk",
  "x8pl-4gum",
  "f6sd-1hto",
  "k2wc-7nar",
  "z5mj-3ebq",
]

const initialSessions = [
  {
    id: "1",
    device: "MacBook Pro · Chrome",
    mobile: false,
    location: "Lisbon, Portugal",
    lastActive: "Active now",
    current: true,
  },
  {
    id: "2",
    device: "iPhone · Safari",
    mobile: true,
    location: "Lisbon, Portugal",
    lastActive: "2 hours ago",
    current: false,
  },
  {
    id: "3",
    device: "Windows PC · Edge",
    mobile: false,
    location: "Berlin, Germany",
    lastActive: "3 days ago",
    current: false,
  },
]

export function Security01() {
  const [twoFactor, setTwoFactor] = useState(false)
  const [setupOpen, setSetupOpen] = useState(false)
  const [sessions, setSessions] = useState(initialSessions)
  const { copied, copy } = useCopyToClipboard()

  return (
    <div className="flex w-full max-w-lg flex-col gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Password</CardTitle>
          <CardDescription>
            Changing it keeps you signed in on this device.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {/* Put your change-password call here. */}
          <Form onFormSubmit={() => {}}>
            <FieldGroup>
              <Field name="currentPassword">
                <FieldLabel>Current password</FieldLabel>
                <Input
                  type="password"
                  required
                  autoComplete="current-password"
                />
                <FieldError />
              </Field>
              <Field name="newPassword">
                <FieldLabel>New password</FieldLabel>
                <Input
                  type="password"
                  required
                  minLength={8}
                  autoComplete="new-password"
                />
                <FieldDescription>At least 8 characters.</FieldDescription>
                <FieldError />
              </Field>
              <Field
                name="confirmPassword"
                validate={(value, values) =>
                  value === values.newPassword
                    ? null
                    : "The passwords don't match."
                }
              >
                <FieldLabel>Confirm new password</FieldLabel>
                <Input type="password" required autoComplete="new-password" />
                <FieldError />
              </Field>
              <Button type="submit" className="self-end">
                Update password
              </Button>
            </FieldGroup>
          </Form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Two-factor authentication</CardTitle>
          <CardDescription>
            Ask for a code from your phone as well as your password.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Field orientation="horizontal">
            <FieldContent>
              <FieldLabel>Authenticator app</FieldLabel>
              <FieldDescription>
                {twoFactor
                  ? "On. You'll enter a code each time you sign in."
                  : "Off. Turn it on to set up your app."}
              </FieldDescription>
            </FieldContent>
            {/* Turning it off should call your API too. */}
            <Switch
              checked={twoFactor}
              onCheckedChange={(checked) =>
                checked ? setSetupOpen(true) : setTwoFactor(false)
              }
            />
          </Field>
          {/* Two-factor turns on only once a code checks out, so closing early leaves it off. */}
          <Dialog open={setupOpen} onOpenChange={setSetupOpen}>
            <DialogContent>
              {twoFactor ? (
                <>
                  <DialogHeader>
                    <DialogTitle>Save your recovery codes</DialogTitle>
                    <DialogDescription>
                      Each code signs you in once if you lose your phone. This
                      is the only time you can see them.
                    </DialogDescription>
                  </DialogHeader>
                  <ul className="grid grid-cols-2 gap-2 rounded-lg bg-muted p-4 text-center font-mono text-sm">
                    {recoveryCodes.map((code) => (
                      <li key={code}>{code}</li>
                    ))}
                  </ul>
                  <DialogFooter>
                    <Button
                      variant="outline"
                      onClick={() => copy(recoveryCodes.join("\n"))}
                    >
                      {copied ? (
                        <IconPlaceholder
                          lucide="CheckIcon"
                          tabler="IconCheck"
                          hugeicons="Tick02Icon"
                          phosphor="CheckIcon"
                          remixicon="RiCheckLine"
                          aria-hidden="true"
                          data-icon="inline-start"
                        />
                      ) : (
                        <IconPlaceholder
                          lucide="CopyIcon"
                          tabler="IconCopy"
                          hugeicons="Copy01Icon"
                          phosphor="CopyIcon"
                          remixicon="RiFileCopyLine"
                          aria-hidden="true"
                          data-icon="inline-start"
                        />
                      )}
                      {copied ? "Copied" : "Copy codes"}
                    </Button>
                    <DialogClose render={<Button />}>Done</DialogClose>
                  </DialogFooter>
                </>
              ) : (
                // Check the code with your API here before turning two-factor on.
                <Form onFormSubmit={() => setTwoFactor(true)}>
                  <DialogHeader>
                    <DialogTitle>Set up two-factor authentication</DialogTitle>
                    <DialogDescription>
                      Scan the QR code with your authenticator app, then enter
                      the 6-digit code it shows.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="flex flex-col items-center gap-2">
                    <QRCode
                      value={otpauthUrl}
                      aria-label="QR code for your authenticator app"
                    />
                    <p className="text-center text-sm text-muted-foreground">
                      Can&apos;t scan it? Enter this key:{" "}
                      <span className="font-mono text-foreground">
                        {secret}
                      </span>
                    </p>
                  </div>
                  <Field name="code">
                    <FieldLabel>Verification code</FieldLabel>
                    <OTPField length={6} required>
                      <OTPFieldGroup>
                        <OTPFieldSlot />
                        <OTPFieldSlot />
                        <OTPFieldSlot />
                        <OTPFieldSlot />
                        <OTPFieldSlot />
                        <OTPFieldSlot />
                      </OTPFieldGroup>
                    </OTPField>
                    <FieldError />
                  </Field>
                  <DialogFooter>
                    <DialogClose render={<Button variant="outline" />}>
                      Cancel
                    </DialogClose>
                    <Button type="submit">Verify</Button>
                  </DialogFooter>
                </Form>
              )}
            </DialogContent>
          </Dialog>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Active sessions</CardTitle>
          <CardDescription>
            Where you&apos;re signed in. Sign out of any you don&apos;t
            recognize.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <ItemGroup>
            {sessions.map((session) => (
              <Item key={session.id} size="sm" className="px-0">
                <ItemMedia variant="icon">
                  {session.mobile ? (
                    <IconPlaceholder
                      lucide="SmartphoneIcon"
                      tabler="IconDeviceMobile"
                      hugeicons="SmartPhone01Icon"
                      phosphor="DeviceMobileIcon"
                      remixicon="RiSmartphoneLine"
                      aria-hidden="true"
                    />
                  ) : (
                    <IconPlaceholder
                      lucide="LaptopIcon"
                      tabler="IconDeviceLaptop"
                      hugeicons="LaptopIcon"
                      phosphor="LaptopIcon"
                      remixicon="RiMacbookLine"
                      aria-hidden="true"
                    />
                  )}
                </ItemMedia>
                <ItemContent className="min-w-0">
                  <ItemTitle>
                    {session.device}
                    {session.current && (
                      <Badge variant="secondary">This device</Badge>
                    )}
                  </ItemTitle>
                  <ItemDescription>
                    {session.location} · {session.lastActive}
                  </ItemDescription>
                </ItemContent>
                {!session.current && (
                  <ItemActions>
                    {/* Call your API to end the session before removing it here. */}
                    <Button
                      variant="ghost"
                      size="sm"
                      aria-label={`Sign out ${session.device}`}
                      onClick={() =>
                        setSessions(sessions.filter((s) => s.id !== session.id))
                      }
                    >
                      Sign out
                    </Button>
                  </ItemActions>
                )}
              </Item>
            ))}
          </ItemGroup>
          <Button
            variant="outline"
            className="self-start"
            disabled={sessions.every((session) => session.current)}
            onClick={() => setSessions(sessions.filter((s) => s.current))}
          >
            Sign out of all other sessions
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}

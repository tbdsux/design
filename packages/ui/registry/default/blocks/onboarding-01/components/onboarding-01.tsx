"use client"

import { useState } from "react"

import { IconPlaceholder } from "@/components/icon-placeholder"
import { Button, buttonVariants } from "@/registry/default/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/default/ui/card"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/registry/default/ui/empty"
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
  InputGroupInput,
  InputGroupText,
} from "@/registry/default/ui/input-group"
import {
  Stepper,
  StepperContent,
  StepperIndicator,
  StepperItem,
  StepperTitle,
} from "@/registry/default/ui/stepper"
import { Textarea } from "@/registry/default/ui/textarea"

const steps = ["Workspace", "Invite", "Done"]

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")

export function Onboarding01() {
  const [step, setStep] = useState(1)
  const [name, setName] = useState("")
  const [slug, setSlug] = useState("")
  const [emails, setEmails] = useState("")

  const invited = emails.split(/[\s,]+/).filter(Boolean).length

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="text-lg">Set up your workspace</CardTitle>
        <CardDescription>It takes about a minute.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-8">
        {/* On the done screen every step shows as complete. */}
        <Stepper
          value={step === steps.length ? step + 1 : step}
          aria-label="Setup progress"
        >
          {steps.map((title, index) => (
            <StepperItem key={title} step={index + 1}>
              <StepperIndicator />
              <StepperContent>
                <StepperTitle>{title}</StepperTitle>
              </StepperContent>
            </StepperItem>
          ))}
        </Stepper>

        {step === 1 && (
          <Form onFormSubmit={() => setStep(2)}>
            <FieldGroup>
              <Field name="name">
                <FieldLabel>Workspace name</FieldLabel>
                <Input
                  required
                  value={name}
                  onChange={(event) => {
                    // The URL follows the name until you edit it yourself.
                    if (slug === slugify(name))
                      setSlug(slugify(event.target.value))
                    setName(event.target.value)
                  }}
                  placeholder="Acme Inc"
                />
                <FieldError />
              </Field>
              <Field name="slug">
                <FieldLabel>Workspace URL</FieldLabel>
                <InputGroup>
                  <InputGroupAddon>
                    <InputGroupText>example.com/</InputGroupText>
                  </InputGroupAddon>
                  <InputGroupInput
                    required
                    pattern="[a-z0-9\-]+"
                    value={slug}
                    onChange={(event) => setSlug(event.target.value)}
                    placeholder="acme"
                  />
                </InputGroup>
                <FieldDescription>
                  Lowercase letters, numbers and dashes.
                </FieldDescription>
                <FieldError />
              </Field>
              <Button type="submit" className="self-end">
                Continue
              </Button>
            </FieldGroup>
          </Form>
        )}

        {step === 2 && (
          <Form onFormSubmit={() => setStep(3)}>
            <FieldGroup>
              <Field name="emails">
                <FieldLabel>Invite your team</FieldLabel>
                <Textarea
                  value={emails}
                  onChange={(event) => setEmails(event.target.value)}
                  placeholder="grace@example.com, alan@example.com"
                />
                <FieldDescription>
                  Separate emails with commas. You can skip this and invite
                  people later.
                </FieldDescription>
              </Field>
              <div className="flex justify-between">
                <Button variant="outline" onClick={() => setStep(1)}>
                  Back
                </Button>
                <Button type="submit">
                  {invited ? `Invite ${invited}` : "Skip"}
                </Button>
              </div>
            </FieldGroup>
          </Form>
        )}

        {step === 3 && (
          <Empty className="p-0">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <IconPlaceholder
                  lucide="CheckIcon"
                  tabler="IconCheck"
                  hugeicons="Tick02Icon"
                  phosphor="CheckIcon"
                  remixicon="RiCheckLine"
                  aria-hidden="true"
                />
              </EmptyMedia>
              <EmptyTitle>{name} is ready</EmptyTitle>
              <EmptyDescription>
                example.com/{slug}
                {invited > 0 &&
                  ` · ${invited} ${invited === 1 ? "invite" : "invites"} sent`}
              </EmptyDescription>
            </EmptyHeader>
            <a href="#" className={buttonVariants()}>
              Go to your workspace
            </a>
          </Empty>
        )}
      </CardContent>
    </Card>
  )
}

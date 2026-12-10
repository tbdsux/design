"use client"

import { useEffect, useRef, useState } from "react"
import { toast } from "sonner"

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/registry/default/ui/avatar"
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
  InputGroupInput,
  InputGroupText,
} from "@/registry/default/ui/input-group"
import { Textarea } from "@/registry/default/ui/textarea"

export function Profile01() {
  const [photo, setPhoto] = useState<string>()
  const [bio, setBio] = useState("Programmer and mathematician.")
  const fileInput = useRef<HTMLInputElement>(null)

  // Frees the preview URL when the photo changes or the card unmounts.
  useEffect(
    () => () => {
      if (photo) URL.revokeObjectURL(photo)
    },
    [photo]
  )

  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle className="text-lg">Profile</CardTitle>
        <CardDescription>This is how others see you.</CardDescription>
      </CardHeader>
      <CardContent>
        {/* Save the profile with your API here; upload the photo file too. */}
        <Form onFormSubmit={() => toast("Your profile is saved.")}>
          <FieldGroup>
            <div className="flex items-center gap-4">
              <Avatar size="lg" className="size-16">
                <AvatarImage src={photo} alt="" />
                <AvatarFallback className="text-lg">AL</AvatarFallback>
              </Avatar>
              <div className="flex flex-col gap-1">
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => fileInput.current?.click()}
                  >
                    Change photo
                  </Button>
                  {photo && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setPhoto(undefined)}
                    >
                      Remove
                    </Button>
                  )}
                </div>
                <p className="text-sm text-muted-foreground">
                  A square JPG or PNG works best.
                </p>
              </div>
              <input
                ref={fileInput}
                type="file"
                accept="image/png,image/jpeg"
                className="sr-only"
                tabIndex={-1}
                aria-hidden="true"
                onChange={(event) => {
                  const file = event.target.files?.[0]
                  if (file) setPhoto(URL.createObjectURL(file))
                  event.target.value = ""
                }}
              />
            </div>
            <Field name="name">
              <FieldLabel>Name</FieldLabel>
              <Input required defaultValue="Ada Lovelace" autoComplete="name" />
              <FieldError />
            </Field>
            <Field name="username">
              <FieldLabel>Username</FieldLabel>
              <InputGroup>
                <InputGroupAddon>
                  <InputGroupText>example.com/</InputGroupText>
                </InputGroupAddon>
                <InputGroupInput
                  required
                  defaultValue="ada"
                  pattern="[a-z0-9_]+"
                  autoComplete="username"
                />
              </InputGroup>
              <FieldDescription>
                Lowercase letters, numbers and underscores.
              </FieldDescription>
              <FieldError />
            </Field>
            <Field name="bio">
              <FieldLabel>Bio</FieldLabel>
              <Textarea
                maxLength={160}
                value={bio}
                onChange={(event) => setBio(event.target.value)}
              />
              <FieldDescription className="text-end tabular-nums">
                {bio.length} / 160
              </FieldDescription>
            </Field>
            <Button type="submit" className="self-end">
              Save changes
            </Button>
          </FieldGroup>
        </Form>
      </CardContent>
    </Card>
  )
}

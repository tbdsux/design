"use client"

import { useState } from "react"

import { IconPlaceholder } from "@/components/icon-placeholder"
import { useCopyToClipboard } from "@/registry/default/hooks/use-copy-to-clipboard"
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/registry/default/ui/alert"
import { Button } from "@/registry/default/ui/button"
import {
  Card,
  CardAction,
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
  DialogTrigger,
} from "@/registry/default/ui/dialog"
import { Field, FieldError, FieldLabel } from "@/registry/default/ui/field"
import { Form } from "@/registry/default/ui/form"
import { Input } from "@/registry/default/ui/input"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/registry/default/ui/input-group"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemTitle,
} from "@/registry/default/ui/item"

type Key = { id: string; name: string; last4: string; created: string }

const initialKeys: Key[] = [
  { id: "1", name: "Production", last4: "9f3a", created: "Oct 2, 2026" },
  { id: "2", name: "Staging", last4: "c71e", created: "Nov 18, 2026" },
]

// Stands in for your API, which makes the key and returns it once.
function createKey() {
  const bytes = crypto.getRandomValues(new Uint8Array(24))
  return `sk_live_${Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("")}`
}

export function ApiKeys01() {
  const [keys, setKeys] = useState(initialKeys)
  const [created, setCreated] = useState<string>()
  const { copied, copy } = useCopyToClipboard()

  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle className="text-lg">API keys</CardTitle>
        <CardDescription>
          Keys let your servers call the API. Keep them secret.
        </CardDescription>
        <CardAction>
          <Dialog onOpenChange={(open) => !open && setCreated(undefined)}>
            <DialogTrigger render={<Button size="sm" />}>
              Create key
            </DialogTrigger>
            <DialogContent>
              {created ? (
                <>
                  <DialogHeader>
                    <DialogTitle>Copy your new key</DialogTitle>
                    <DialogDescription>
                      This is the only time you can see it.
                    </DialogDescription>
                  </DialogHeader>
                  <InputGroup>
                    <InputGroupInput
                      readOnly
                      value={created}
                      aria-label="New API key"
                      className="font-mono"
                    />
                    <InputGroupAddon align="inline-end">
                      <InputGroupButton
                        size="icon-xs"
                        aria-label={copied ? "Copied" : "Copy key"}
                        onClick={() => copy(created)}
                      >
                        {copied ? (
                          <IconPlaceholder
                            lucide="CheckIcon"
                            tabler="IconCheck"
                            hugeicons="Tick02Icon"
                            phosphor="CheckIcon"
                            remixicon="RiCheckLine"
                            aria-hidden="true"
                          />
                        ) : (
                          <IconPlaceholder
                            lucide="CopyIcon"
                            tabler="IconCopy"
                            hugeicons="Copy01Icon"
                            phosphor="CopyIcon"
                            remixicon="RiFileCopyLine"
                            aria-hidden="true"
                          />
                        )}
                      </InputGroupButton>
                    </InputGroupAddon>
                  </InputGroup>
                  <DialogFooter>
                    <DialogClose render={<Button />}>Done</DialogClose>
                  </DialogFooter>
                </>
              ) : (
                <Form
                  onFormSubmit={(values) => {
                    const key = createKey()
                    setKeys([
                      ...keys,
                      {
                        id: key,
                        name: String(values.name),
                        last4: key.slice(-4),
                        created: "Just now",
                      },
                    ])
                    setCreated(key)
                  }}
                >
                  <DialogHeader>
                    <DialogTitle>Create an API key</DialogTitle>
                    <DialogDescription>
                      Name it after where you&apos;ll use it.
                    </DialogDescription>
                  </DialogHeader>
                  <Field name="name">
                    <FieldLabel>Name</FieldLabel>
                    <Input required placeholder="e.g. Production" />
                    <FieldError />
                  </Field>
                  <DialogFooter>
                    <DialogClose render={<Button variant="outline" />}>
                      Cancel
                    </DialogClose>
                    <Button type="submit">Create</Button>
                  </DialogFooter>
                </Form>
              )}
            </DialogContent>
          </Dialog>
        </CardAction>
      </CardHeader>
      <CardContent>
        {keys.length === 0 ? (
          <Alert>
            <AlertTitle>No keys yet</AlertTitle>
            <AlertDescription>
              Create one to start using the API.
            </AlertDescription>
          </Alert>
        ) : (
          <ItemGroup>
            {keys.map((key) => (
              <Item key={key.id} variant="outline" size="sm">
                <ItemContent className="min-w-0">
                  <ItemTitle>{key.name}</ItemTitle>
                  <ItemDescription className="font-mono">
                    sk_live_••••{key.last4}
                  </ItemDescription>
                </ItemContent>
                <ItemActions>
                  <span className="text-sm text-muted-foreground">
                    {key.created}
                  </span>
                  {/* Call your API to revoke the key before removing it here. */}
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-destructive"
                    onClick={() => setKeys(keys.filter((k) => k.id !== key.id))}
                  >
                    Revoke
                  </Button>
                </ItemActions>
              </Item>
            ))}
          </ItemGroup>
        )}
      </CardContent>
    </Card>
  )
}

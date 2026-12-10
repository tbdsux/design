"use client"

import { useState, type FormEvent } from "react"

import { IconPlaceholder } from "@/components/icon-placeholder"
import { useCopyToClipboard } from "@/registry/default/hooks/use-copy-to-clipboard"
import { Avatar, AvatarFallback } from "@/registry/default/ui/avatar"
import { Button } from "@/registry/default/ui/button"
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
  Popover,
  PopoverContent,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/registry/default/ui/popover"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/default/ui/select"
import { Separator } from "@/registry/default/ui/separator"

const roles = [
  { label: "Can edit", value: "edit" },
  { label: "Can view", value: "view" },
]

const access = [
  { label: "Only people invited", value: "restricted" },
  { label: "Anyone with the link", value: "link" },
]

type Person = { email: string; name: string; role: string; owner?: boolean }

const initialPeople: Person[] = [
  { email: "ada@example.com", name: "Ada Lovelace", role: "edit", owner: true },
  { email: "grace@example.com", name: "Grace Hopper", role: "edit" },
]

const initials = (name: string) =>
  name
    .split("@")[0]
    .split(/[\s._-]/)
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()

export function Share01() {
  const [people, setPeople] = useState(initialPeople)
  const { copied, copy } = useCopyToClipboard()

  function invite(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const email = String(new FormData(form).get("email")).trim()
    if (!people.some((person) => person.email === email)) {
      setPeople([...people, { email, name: email, role: "view" }])
    }
    form.reset()
  }

  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>
        <IconPlaceholder
          lucide="Share2Icon"
          tabler="IconShare"
          hugeicons="Share08Icon"
          phosphor="ShareNetworkIcon"
          remixicon="RiShareLine"
          aria-hidden="true"
        />
        Share
      </PopoverTrigger>
      <PopoverContent align="end" className="w-96">
        <PopoverHeader>
          <PopoverTitle>Share “Q4 planning”</PopoverTitle>
        </PopoverHeader>
        <form onSubmit={invite} className="flex gap-2">
          <Input
            name="email"
            type="email"
            required
            placeholder="Add people by email"
            aria-label="Email address"
          />
          <Button type="submit">Invite</Button>
        </form>
        <ItemGroup className="gap-2">
          {people.map((person) => (
            <Item key={person.email} size="sm" className="px-0 py-1">
              <ItemMedia>
                <Avatar size="sm">
                  <AvatarFallback>{initials(person.name)}</AvatarFallback>
                </Avatar>
              </ItemMedia>
              <ItemContent className="min-w-0">
                <ItemTitle className="truncate">{person.name}</ItemTitle>
                {person.name !== person.email && (
                  <ItemDescription className="truncate">
                    {person.email}
                  </ItemDescription>
                )}
              </ItemContent>
              <ItemActions>
                {person.owner ? (
                  <span className="text-sm text-muted-foreground">Owner</span>
                ) : (
                  <Select items={roles} defaultValue={person.role}>
                    <SelectTrigger
                      size="sm"
                      className="w-28"
                      aria-label={`Access for ${person.name}`}
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {roles.map((role) => (
                        <SelectItem key={role.value} value={role.value}>
                          {role.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              </ItemActions>
            </Item>
          ))}
        </ItemGroup>
        <Separator />
        <div className="flex items-center gap-2">
          <Select items={access} defaultValue="restricted">
            <SelectTrigger
              size="sm"
              className="flex-1"
              aria-label="General access"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {access.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button
            variant="outline"
            size="sm"
            onClick={() => copy(window.location.href)}
          >
            {copied ? "Copied" : "Copy link"}
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  )
}

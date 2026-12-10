"use client"

import { useState, type FormEvent } from "react"

import { Avatar, AvatarFallback } from "@/registry/default/ui/avatar"
import { Badge } from "@/registry/default/ui/badge"
import { Button } from "@/registry/default/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/default/ui/card"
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/default/ui/select"

const roles = [
  { label: "Owner", value: "owner" },
  { label: "Editor", value: "editor" },
  { label: "Viewer", value: "viewer" },
]

type Member = { name: string; email: string; role: string; invited?: boolean }

const initialMembers: Member[] = [
  { name: "Ada Lovelace", email: "ada@example.com", role: "owner" },
  { name: "Grace Hopper", email: "grace@example.com", role: "editor" },
  { name: "Alan Turing", email: "alan@example.com", role: "viewer" },
]

const initials = (name: string) =>
  name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()

export function Team01() {
  const [members, setMembers] = useState(initialMembers)

  function invite(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const email = String(new FormData(form).get("email")).trim()
    // Emails are the list keys, so the same address can't be added twice.
    if (!members.some((member) => member.email === email)) {
      setMembers([
        ...members,
        { name: email.split("@")[0], email, role: "viewer", invited: true },
      ])
    }
    form.reset()
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="text-lg">Team members</CardTitle>
        <CardDescription>
          Invite your team and choose what each person can do.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <form onSubmit={invite} className="flex gap-2">
          <Input
            name="email"
            type="email"
            required
            placeholder="name@example.com"
            aria-label="Email address"
          />
          <Button type="submit">Invite</Button>
        </form>
        <ItemGroup>
          {members.map((member) => (
            <Item key={member.email} className="px-0">
              <ItemMedia>
                <Avatar>
                  <AvatarFallback>{initials(member.name)}</AvatarFallback>
                </Avatar>
              </ItemMedia>
              <ItemContent className="min-w-0">
                <ItemTitle>
                  {member.name}
                  {member.invited && <Badge variant="secondary">Invited</Badge>}
                </ItemTitle>
                <ItemDescription className="truncate">
                  {member.email}
                </ItemDescription>
              </ItemContent>
              <ItemActions>
                <Select items={roles} defaultValue={member.role}>
                  <SelectTrigger
                    size="sm"
                    className="w-24"
                    aria-label={`Role for ${member.name}`}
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
              </ItemActions>
            </Item>
          ))}
        </ItemGroup>
      </CardContent>
    </Card>
  )
}

"use client"

import { useState } from "react"

import { IconPlaceholder } from "@/components/icon-placeholder"
import { Avatar, AvatarFallback } from "@/registry/default/ui/avatar"
import { Button } from "@/registry/default/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/default/ui/card"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/registry/default/ui/empty"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/registry/default/ui/input-group"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/registry/default/ui/pagination"
import { RelativeTime } from "@/registry/default/ui/relative-time"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/default/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/registry/default/ui/table"

const types = [
  { label: "All events", value: "all" },
  { label: "Sign-ins", value: "auth" },
  { label: "Members", value: "member" },
  { label: "API keys", value: "key" },
  { label: "Settings", value: "settings" },
]

const MINUTE = 60_000
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR

// Times are offsets from when the page opens, so the sample stays recent.
const events = [
  {
    id: "12",
    actor: "Ada Lovelace",
    action: "Signed in",
    type: "auth",
    target: "Web app",
    ip: "203.0.113.24",
    ago: 2 * MINUTE,
  },
  {
    id: "11",
    actor: "Grace Hopper",
    action: "Created API key",
    type: "key",
    target: "Production",
    ip: "198.51.100.7",
    ago: 18 * MINUTE,
  },
  {
    id: "10",
    actor: "Ada Lovelace",
    action: "Changed role",
    type: "member",
    target: "alan@example.com",
    ip: "203.0.113.24",
    ago: 45 * MINUTE,
  },
  {
    id: "9",
    actor: "Alan Turing",
    action: "Failed sign-in",
    type: "auth",
    target: "Web app",
    ip: "192.0.2.161",
    ago: 2 * HOUR,
  },
  {
    id: "8",
    actor: "Katherine Johnson",
    action: "Turned on two-factor",
    type: "auth",
    target: "Own account",
    ip: "198.51.100.42",
    ago: 5 * HOUR,
  },
  {
    id: "7",
    actor: "Grace Hopper",
    action: "Revoked API key",
    type: "key",
    target: "Staging",
    ip: "198.51.100.7",
    ago: DAY,
  },
  {
    id: "6",
    actor: "Ada Lovelace",
    action: "Invited member",
    type: "member",
    target: "margaret@example.com",
    ip: "203.0.113.24",
    ago: DAY + 3 * HOUR,
  },
  {
    id: "5",
    actor: "Alan Turing",
    action: "Updated single sign-on",
    type: "settings",
    target: "SAML",
    ip: "192.0.2.161",
    ago: 2 * DAY,
  },
  {
    id: "4",
    actor: "Margaret Hamilton",
    action: "Signed in",
    type: "auth",
    target: "CLI",
    ip: "203.0.113.90",
    ago: 3 * DAY,
  },
  {
    id: "3",
    actor: "Ada Lovelace",
    action: "Removed member",
    type: "member",
    target: "dennis@example.com",
    ip: "203.0.113.24",
    ago: 4 * DAY,
  },
  {
    id: "2",
    actor: "Grace Hopper",
    action: "Changed IP allowlist",
    type: "settings",
    target: "Workspace",
    ip: "198.51.100.7",
    ago: 6 * DAY,
  },
  {
    id: "1",
    actor: "Katherine Johnson",
    action: "Exported audit log",
    type: "settings",
    target: "CSV file",
    ip: "198.51.100.42",
    ago: 9 * DAY,
  },
]

const pageSize = 5

const initials = (name: string) =>
  name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()

export function AuditLog01() {
  // Fixed when the page opens, so the times count up from there.
  const [openedAt] = useState(() => Date.now())
  const [search, setSearch] = useState("")
  const [type, setType] = useState("all")
  const [page, setPage] = useState(1)

  const query = search.trim().toLowerCase()
  const matches = events.filter(
    (event) =>
      (type === "all" || event.type === type) &&
      [event.actor, event.action, event.target, event.ip].some((text) =>
        text.toLowerCase().includes(query)
      )
  )
  const pageCount = Math.ceil(matches.length / pageSize)
  const shown = matches.slice((page - 1) * pageSize, page * pageSize)

  return (
    <Card className="w-full max-w-3xl">
      <CardHeader>
        <CardTitle className="text-lg">Audit log</CardTitle>
        <CardDescription>
          Security and admin events in your workspace.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex flex-col gap-2 sm:flex-row">
          <InputGroup className="sm:max-w-xs">
            <InputGroupInput
              type="search"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value)
                setPage(1)
              }}
              placeholder="Search events"
              aria-label="Search events"
            />
            <InputGroupAddon>
              <IconPlaceholder
                lucide="SearchIcon"
                tabler="IconSearch"
                hugeicons="Search01Icon"
                phosphor="MagnifyingGlassIcon"
                remixicon="RiSearchLine"
                aria-hidden="true"
              />
            </InputGroupAddon>
          </InputGroup>
          <Select
            items={types}
            value={type}
            onValueChange={(value) => {
              setType(value ?? "all")
              setPage(1)
            }}
          >
            <SelectTrigger className="sm:w-40" aria-label="Event type">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {types.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        {matches.length === 0 ? (
          <Empty className="border">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <IconPlaceholder
                  lucide="SearchIcon"
                  tabler="IconSearch"
                  hugeicons="Search01Icon"
                  phosphor="MagnifyingGlassIcon"
                  remixicon="RiSearchLine"
                  aria-hidden="true"
                />
              </EmptyMedia>
              <EmptyTitle>No events found</EmptyTitle>
              <EmptyDescription>
                Try another search or event type.
              </EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSearch("")
                  setType("all")
                  setPage(1)
                }}
              >
                Clear filters
              </Button>
            </EmptyContent>
          </Empty>
        ) : (
          <>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Actor</TableHead>
                  <TableHead>Action</TableHead>
                  <TableHead>Target</TableHead>
                  <TableHead>IP address</TableHead>
                  <TableHead className="text-end">Time</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {shown.map((event) => (
                  <TableRow key={event.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Avatar size="sm">
                          <AvatarFallback>
                            {initials(event.actor)}
                          </AvatarFallback>
                        </Avatar>
                        <span className="font-medium">{event.actor}</span>
                      </div>
                    </TableCell>
                    <TableCell>{event.action}</TableCell>
                    <TableCell className="text-muted-foreground">
                      {event.target}
                    </TableCell>
                    <TableCell className="font-mono text-muted-foreground">
                      {event.ip}
                    </TableCell>
                    <TableCell className="text-end text-muted-foreground">
                      <RelativeTime date={openedAt - event.ago} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            {pageCount > 1 && (
              <Pagination>
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious
                      render={<button type="button" disabled={page === 1} />}
                      onClick={() => setPage(page - 1)}
                    />
                  </PaginationItem>
                  {Array.from(
                    { length: pageCount },
                    (_, index) => index + 1
                  ).map((number) => (
                    <PaginationItem key={number}>
                      <PaginationLink
                        render={<button type="button" />}
                        isActive={number === page}
                        onClick={() => setPage(number)}
                      >
                        {number}
                      </PaginationLink>
                    </PaginationItem>
                  ))}
                  <PaginationItem>
                    <PaginationNext
                      render={
                        <button type="button" disabled={page === pageCount} />
                      }
                      onClick={() => setPage(page + 1)}
                    />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            )}
          </>
        )}
      </CardContent>
    </Card>
  )
}

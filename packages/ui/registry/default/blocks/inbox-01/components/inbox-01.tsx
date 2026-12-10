"use client"

import { useState } from "react"

import { IconPlaceholder } from "@/components/icon-placeholder"
import { Avatar, AvatarFallback } from "@/registry/default/ui/avatar"
import { Badge } from "@/registry/default/ui/badge"
import { Button } from "@/registry/default/ui/button"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/registry/default/ui/empty"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/registry/default/ui/popover"
import { Tabs, TabsList, TabsTrigger } from "@/registry/default/ui/tabs"

const initialNotifications = [
  {
    id: "1",
    who: "Grace Hopper",
    initials: "GH",
    text: "mentioned you in “Q4 planning”",
    time: "5 min ago",
    unread: true,
  },
  {
    id: "2",
    who: "Alan Turing",
    initials: "AT",
    text: "assigned you “Fix the export timeout”",
    time: "1 h ago",
    unread: true,
  },
  {
    id: "3",
    who: "Ada Lovelace",
    initials: "AL",
    text: "replied to your comment",
    time: "3 h ago",
    unread: true,
  },
  {
    id: "4",
    who: "Katherine Johnson",
    initials: "KJ",
    text: "accepted your invite",
    time: "Yesterday",
    unread: false,
  },
]

export function Inbox01() {
  const [notifications, setNotifications] = useState(initialNotifications)
  const [tab, setTab] = useState("all")

  const unread = notifications.filter((item) => item.unread).length
  const shown =
    tab === "unread"
      ? notifications.filter((item) => item.unread)
      : notifications

  const markRead = (id?: string) =>
    setNotifications(
      notifications.map((item) =>
        id === undefined || item.id === id ? { ...item, unread: false } : item
      )
    )

  return (
    <Popover>
      <PopoverTrigger
        render={<Button variant="outline" size="icon" className="relative" />}
        aria-label={`Notifications, ${unread} unread`}
      >
        <IconPlaceholder
          lucide="BellIcon"
          tabler="IconBell"
          hugeicons="Notification01Icon"
          phosphor="BellIcon"
          remixicon="RiNotification3Line"
          aria-hidden="true"
        />
        {unread > 0 && (
          <Badge className="absolute -inset-e-2 -top-2 min-w-5 px-1 tabular-nums">
            {unread}
          </Badge>
        )}
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80 gap-0 p-0">
        <div className="flex items-center justify-between gap-2 border-b p-3">
          <Tabs value={tab} onValueChange={setTab}>
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="unread">Unread</TabsTrigger>
            </TabsList>
          </Tabs>
          <Button
            variant="ghost"
            size="sm"
            disabled={unread === 0}
            onClick={() => markRead()}
          >
            Mark all as read
          </Button>
        </div>
        {shown.length === 0 ? (
          <Empty className="py-10">
            <EmptyHeader>
              <EmptyTitle>You&apos;re all caught up</EmptyTitle>
              <EmptyDescription>
                New notifications show up here.
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : (
          <ul className="flex max-h-80 flex-col overflow-y-auto p-1">
            {shown.map((item) => (
              <li key={item.id}>
                {/* Open the thing the notification is about here. */}
                <button
                  type="button"
                  onClick={() => markRead(item.id)}
                  className="flex w-full items-start gap-3 rounded-md p-2 text-start text-sm hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                >
                  <Avatar size="sm">
                    <AvatarFallback>{item.initials}</AvatarFallback>
                  </Avatar>
                  <span className="flex flex-1 flex-col gap-0.5">
                    <span>
                      <span className="font-medium">{item.who}</span>{" "}
                      {item.text}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {item.time}
                    </span>
                  </span>
                  {item.unread && (
                    <span className="mt-1.5 size-2 shrink-0 rounded-full bg-primary">
                      <span className="sr-only">Unread</span>
                    </span>
                  )}
                </button>
              </li>
            ))}
          </ul>
        )}
      </PopoverContent>
    </Popover>
  )
}

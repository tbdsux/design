"use client"

import { useId, useState } from "react"
import { cn } from "cn"

import { IconPlaceholder } from "@/components/icon-placeholder"
import { Avatar, AvatarFallback } from "@/registry/default/ui/avatar"
import { Button } from "@/registry/default/ui/button"
import { Label } from "@/registry/default/ui/label"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/registry/default/ui/sidebar"
import { Switch } from "@/registry/default/ui/switch"

const folders = [
  {
    title: "Inbox",
    icon: (
      <IconPlaceholder
        lucide="InboxIcon"
        tabler="IconInbox"
        hugeicons="InboxIcon"
        phosphor="TrayIcon"
        remixicon="RiInboxLine"
        aria-hidden="true"
      />
    ),
  },
  {
    title: "Drafts",
    icon: (
      <IconPlaceholder
        lucide="FileIcon"
        tabler="IconFile"
        hugeicons="File01Icon"
        phosphor="FileIcon"
        remixicon="RiFileLine"
        aria-hidden="true"
      />
    ),
  },
  {
    title: "Sent",
    icon: (
      <IconPlaceholder
        lucide="SendIcon"
        tabler="IconSend"
        hugeicons="SentIcon"
        phosphor="PaperPlaneTiltIcon"
        remixicon="RiSendPlaneLine"
        aria-hidden="true"
      />
    ),
  },
  {
    title: "Archive",
    icon: (
      <IconPlaceholder
        lucide="ArchiveIcon"
        tabler="IconArchive"
        hugeicons="Archive01Icon"
        phosphor="ArchiveIcon"
        remixicon="RiArchiveLine"
        aria-hidden="true"
      />
    ),
  },
]

const initialMails = [
  {
    id: "1",
    folder: "Inbox",
    from: "Grace Hopper",
    subject: "Release 2.4 is ready for review",
    body: "Hi team, the release branch is cut and the changelog is drafted. Could you look over the billing changes before Thursday? I'd like to ship on Friday morning if nothing comes up.",
    date: "09:42",
    unread: true,
  },
  {
    id: "2",
    folder: "Inbox",
    from: "Alan Turing",
    subject: "Re: Export timeouts",
    body: "I traced it to the report query: it loads every row before streaming. Paging it in batches of 1,000 brings a 50k-row export down to eight seconds. PR coming this afternoon.",
    date: "08:15",
    unread: true,
  },
  {
    id: "3",
    folder: "Inbox",
    from: "Katherine Johnson",
    subject: "Q4 planning notes",
    body: "Notes from today's planning are in the doc. The short version: we focus on onboarding and usage-based billing, and push the mobile app to Q1.",
    date: "Yesterday",
    unread: false,
  },
  {
    id: "4",
    folder: "Inbox",
    from: "Margaret Hamilton",
    subject: "On-call handover",
    body: "Quiet week. One alert on Tuesday for disk usage on the worker pool, which I resized. Runbook is updated. You're on from Monday.",
    date: "Mon",
    unread: false,
  },
  {
    id: "5",
    folder: "Sent",
    from: "Ada Lovelace",
    subject: "Offsite dates",
    body: "Proposing March 12 to 14. Let me know by Friday if those don't work for you.",
    date: "Dec 2",
    unread: false,
  },
]

const initials = (name: string) =>
  name
    .split(" ")
    .map((word) => word[0])
    .join("")

export function Sidebar05() {
  const id = useId()
  const [mails, setMails] = useState(initialMails)
  const [folder, setFolder] = useState("Inbox")
  const [unreadOnly, setUnreadOnly] = useState(false)
  const [selectedId, setSelectedId] = useState("1")

  const list = mails.filter(
    (mail) => mail.folder === folder && (!unreadOnly || mail.unread)
  )
  const selected = mails.find((mail) => mail.id === selectedId)

  function open(mailId: string) {
    setSelectedId(mailId)
    setMails(
      mails.map((mail) =>
        mail.id === mailId ? { ...mail, unread: false } : mail
      )
    )
  }

  return (
    // In an app, drop the classes on SidebarProvider and Sidebar: they keep this preview inside its box.
    <SidebarProvider className="relative h-160 min-h-0 overflow-hidden rounded-xl border">
      <Sidebar className="absolute h-full">
        <SidebarHeader>
          <Button className="w-full">
            <IconPlaceholder
              lucide="PenSquareIcon"
              tabler="IconEdit"
              hugeicons="PencilEdit02Icon"
              phosphor="PencilSimpleIcon"
              remixicon="RiEditBoxLine"
              aria-hidden="true"
            />
            Compose
          </Button>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupContent>
              <SidebarMenu>
                {folders.map((item) => {
                  const unread = mails.filter(
                    (mail) => mail.folder === item.title && mail.unread
                  ).length
                  return (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton
                        isActive={item.title === folder}
                        onClick={() => setFolder(item.title)}
                      >
                        {item.icon}
                        <span>{item.title}</span>
                      </SidebarMenuButton>
                      {unread > 0 && (
                        <SidebarMenuBadge>{unread}</SidebarMenuBadge>
                      )}
                    </SidebarMenuItem>
                  )
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset className="min-w-0">
        <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ms-1" />
          <h2 className="font-medium">{folder}</h2>
          <div className="ms-auto flex items-center gap-2">
            <Switch
              id={`${id}-unread`}
              size="sm"
              checked={unreadOnly}
              onCheckedChange={setUnreadOnly}
            />
            <Label htmlFor={`${id}-unread`} className="font-normal">
              Unread only
            </Label>
          </div>
        </header>
        <div className="flex min-h-0 flex-1">
          <ul
            aria-label={`${folder} messages`}
            className="flex w-72 shrink-0 flex-col overflow-y-auto border-e"
          >
            {list.map((mail) => (
              <li key={mail.id}>
                <button
                  type="button"
                  aria-current={mail.id === selectedId || undefined}
                  onClick={() => open(mail.id)}
                  className={cn(
                    "flex w-full flex-col gap-1 border-b p-3 text-start text-sm hover:bg-muted/50 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none focus-visible:ring-inset",
                    mail.id === selectedId && "bg-muted"
                  )}
                >
                  <span className="flex items-center gap-2">
                    {mail.unread && (
                      <span className="size-2 shrink-0 rounded-full bg-primary">
                        <span className="sr-only">Unread</span>
                      </span>
                    )}
                    <span
                      className={cn("truncate", mail.unread && "font-semibold")}
                    >
                      {mail.from}
                    </span>
                    <span className="ms-auto shrink-0 text-xs text-muted-foreground">
                      {mail.date}
                    </span>
                  </span>
                  <span className="truncate font-medium">{mail.subject}</span>
                  <span className="line-clamp-2 text-xs text-muted-foreground">
                    {mail.body}
                  </span>
                </button>
              </li>
            ))}
            {list.length === 0 && (
              <li className="p-6 text-center text-sm text-muted-foreground">
                No messages.
              </li>
            )}
          </ul>
          {selected && list.includes(selected) ? (
            <article className="flex min-w-0 flex-1 flex-col gap-4 overflow-y-auto p-6">
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarFallback>{initials(selected.from)}</AvatarFallback>
                </Avatar>
                <div className="flex min-w-0 flex-col">
                  <span className="font-medium">{selected.from}</span>
                  <span className="text-sm text-muted-foreground">
                    {selected.date}
                  </span>
                </div>
              </div>
              <h3 className="font-heading text-lg font-semibold">
                {selected.subject}
              </h3>
              <p className="text-sm leading-relaxed">{selected.body}</p>
            </article>
          ) : (
            <p className="flex flex-1 items-center justify-center text-sm text-muted-foreground">
              Pick a message to read it.
            </p>
          )}
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}

"use client"

import { useId } from "react"

import { Avatar, AvatarFallback } from "@/registry/default/ui/avatar"
import { Badge } from "@/registry/default/ui/badge"
import { Label } from "@/registry/default/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/default/ui/select"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarProvider,
  SidebarSeparator,
  SidebarTrigger,
} from "@/registry/default/ui/sidebar"

const statuses = [
  { label: "Backlog", value: "backlog" },
  { label: "In progress", value: "progress" },
  { label: "In review", value: "review" },
  { label: "Done", value: "done" },
]

const priorities = [
  { label: "Urgent", value: "urgent" },
  { label: "High", value: "high" },
  { label: "Medium", value: "medium" },
  { label: "Low", value: "low" },
]

function PropertySelect({
  label,
  items,
  defaultValue,
}: {
  label: string
  items: { label: string; value: string }[]
  defaultValue: string
}) {
  const id = useId()
  return (
    <div className="grid grid-cols-[6rem_1fr] items-center gap-2">
      <Label id={id} className="font-normal text-muted-foreground">
        {label}
      </Label>
      <Select items={items} defaultValue={defaultValue}>
        <SelectTrigger size="sm" className="w-full" aria-labelledby={id}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {items.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

export function Sidebar06() {
  return (
    // In an app, drop the classes on SidebarProvider and Sidebar: they keep this preview inside its box.
    <SidebarProvider className="relative h-160 min-h-0 overflow-hidden rounded-xl border">
      <SidebarInset className="min-w-0">
        <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4">
          <span className="text-sm text-muted-foreground">Web / ENG-142</span>
          <SidebarTrigger className="ms-auto -me-1" />
        </header>
        {/* Your page goes here. */}
        <div className="flex flex-1 flex-col gap-4 overflow-auto p-6">
          <h2 className="font-heading text-2xl font-semibold tracking-tight">
            Export times out above 10k rows
          </h2>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Exporting a report with more than about 10,000 rows fails after 30
            seconds. The query loads every row before streaming, so large
            workspaces hit the gateway timeout.
          </p>
          <div className="min-h-48 flex-1 rounded-xl bg-muted/50" />
        </div>
      </SidebarInset>
      <Sidebar side="right" className="absolute h-full">
        <SidebarHeader className="h-14 justify-center border-b px-4">
          <h3 className="text-sm font-medium">Details</h3>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Properties</SidebarGroupLabel>
            <SidebarGroupContent className="flex flex-col gap-2 px-2">
              <PropertySelect
                label="Status"
                items={statuses}
                defaultValue="progress"
              />
              <PropertySelect
                label="Priority"
                items={priorities}
                defaultValue="high"
              />
              <div className="grid grid-cols-[6rem_1fr] items-center gap-2 text-sm">
                <span className="text-muted-foreground">Assignee</span>
                <span className="flex items-center gap-2">
                  <Avatar size="sm">
                    <AvatarFallback>AT</AvatarFallback>
                  </Avatar>
                  Alan Turing
                </span>
              </div>
              <div className="grid grid-cols-[6rem_1fr] items-center gap-2 text-sm">
                <span className="text-muted-foreground">Due</span>
                <time dateTime="2026-12-18">Dec 18</time>
              </div>
            </SidebarGroupContent>
          </SidebarGroup>
          <SidebarSeparator />
          <SidebarGroup>
            <SidebarGroupLabel>Labels</SidebarGroupLabel>
            <SidebarGroupContent className="flex flex-wrap gap-1.5 px-2">
              <Badge variant="secondary" tone="destructive">
                Bug
              </Badge>
              <Badge variant="secondary" tone="info">
                Reports
              </Badge>
              <Badge variant="secondary">Performance</Badge>
            </SidebarGroupContent>
          </SidebarGroup>
          <SidebarSeparator />
          <SidebarGroup>
            <SidebarGroupLabel>Activity</SidebarGroupLabel>
            <SidebarGroupContent className="px-2 text-sm text-muted-foreground">
              <ul className="flex flex-col gap-2">
                <li>Grace opened this · 2 days ago</li>
                <li>Ada set priority to High · Yesterday</li>
                <li>Alan moved it to In progress · 2 h ago</li>
              </ul>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  )
}

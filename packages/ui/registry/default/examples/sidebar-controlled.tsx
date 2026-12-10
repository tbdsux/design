"use client"

import * as React from "react"

import { IconPlaceholder } from "@/components/icon-placeholder"
import { Button } from "@/registry/default/ui/button"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/registry/default/ui/sidebar"

const items = [
  {
    title: "Home",
    icon: (
      <IconPlaceholder
        lucide="HomeIcon"
        tabler="IconHome"
        hugeicons="Home01Icon"
        phosphor="HouseIcon"
        remixicon="RiHomeLine"
        aria-hidden="true"
      />
    ),
  },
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
    title: "Calendar",
    icon: (
      <IconPlaceholder
        lucide="CalendarIcon"
        tabler="IconCalendar"
        hugeicons="Calendar01Icon"
        phosphor="CalendarIcon"
        remixicon="RiCalendarLine"
        aria-hidden="true"
      />
    ),
  },
]

export default function SidebarControlledExample() {
  const [open, setOpen] = React.useState(false)

  // In an app, drop the classes on SidebarProvider and Sidebar: they keep this preview inside its box.
  return (
    <SidebarProvider
      open={open}
      onOpenChange={setOpen}
      className="relative h-80 min-h-0 overflow-hidden rounded-lg border"
    >
      <Sidebar className="absolute h-full">
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupContent>
              <SidebarMenu>
                {items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton render={<a href="#" />}>
                      {item.icon}
                      <span>{item.title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-12 items-center px-4">
          <Button variant="outline" size="sm" onClick={() => setOpen(!open)}>
            {open ? "Close" : "Open"} sidebar
          </Button>
        </header>
      </SidebarInset>
    </SidebarProvider>
  )
}

"use client"

import { IconPlaceholder } from "@/components/icon-placeholder"
import { Avatar, AvatarFallback } from "@/registry/default/ui/avatar"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/registry/default/ui/breadcrumb"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/registry/default/ui/dropdown-menu"
import { Separator } from "@/registry/default/ui/separator"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@/registry/default/ui/sidebar"

const nav = [
  {
    label: "Workspace",
    items: [
      {
        title: "Dashboard",
        active: true,
        icon: (
          <IconPlaceholder
            lucide="LayoutDashboardIcon"
            tabler="IconLayoutDashboard"
            hugeicons="DashboardSquare01Icon"
            phosphor="SquaresFourIcon"
            remixicon="RiDashboardLine"
            aria-hidden="true"
          />
        ),
      },
      {
        title: "Inbox",
        badge: 3,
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
        title: "Projects",
        icon: (
          <IconPlaceholder
            lucide="FolderIcon"
            tabler="IconFolder"
            hugeicons="Folder01Icon"
            phosphor="FolderIcon"
            remixicon="RiFolderLine"
            aria-hidden="true"
          />
        ),
      },
      {
        title: "Reports",
        icon: (
          <IconPlaceholder
            lucide="ChartColumnIcon"
            tabler="IconChartBar"
            hugeicons="ChartColumnIcon"
            phosphor="ChartBarIcon"
            remixicon="RiBarChartLine"
            aria-hidden="true"
          />
        ),
      },
    ],
  },
  {
    label: "Settings",
    items: [
      {
        title: "Team",
        icon: (
          <IconPlaceholder
            lucide="UsersIcon"
            tabler="IconUsers"
            hugeicons="UserGroupIcon"
            phosphor="UsersIcon"
            remixicon="RiTeamLine"
            aria-hidden="true"
          />
        ),
      },
      {
        title: "Billing",
        icon: (
          <IconPlaceholder
            lucide="CreditCardIcon"
            tabler="IconCreditCard"
            hugeicons="CreditCardIcon"
            phosphor="CreditCardIcon"
            remixicon="RiBankCardLine"
            aria-hidden="true"
          />
        ),
      },
    ],
  },
]

const chevrons = (
  <IconPlaceholder
    lucide="ChevronsUpDownIcon"
    tabler="IconSelector"
    hugeicons="UnfoldMoreIcon"
    phosphor="CaretUpDownIcon"
    remixicon="RiExpandUpDownLine"
    aria-hidden="true"
    className="ms-auto"
  />
)

export function Dashboard01() {
  return (
    // In an app, drop the classes on SidebarProvider and Sidebar: they keep this preview inside its box.
    <SidebarProvider className="relative h-160 min-h-0 overflow-hidden rounded-xl border">
      <Sidebar collapsible="icon" className="absolute h-full">
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <DropdownMenu>
                <DropdownMenuTrigger render={<SidebarMenuButton size="lg" />}>
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary font-semibold text-primary-foreground">
                    A
                  </span>
                  <span className="flex min-w-0 flex-col leading-tight">
                    <span className="truncate font-medium">Acme Inc</span>
                    <span className="truncate text-xs text-muted-foreground">
                      Pro plan
                    </span>
                  </span>
                  {chevrons}
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-56">
                  <DropdownMenuItem>Acme Inc</DropdownMenuItem>
                  <DropdownMenuItem>Acme Labs</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>Create workspace</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent>
          {nav.map((group) => (
            <SidebarGroup key={group.label}>
              <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {group.items.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton
                        isActive={item.active}
                        tooltip={item.title}
                        render={<a href="#" />}
                      >
                        {item.icon}
                        <span>{item.title}</span>
                      </SidebarMenuButton>
                      {item.badge && (
                        <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>
                      )}
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ))}
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <DropdownMenu>
                <DropdownMenuTrigger render={<SidebarMenuButton size="lg" />}>
                  <Avatar>
                    <AvatarFallback>AL</AvatarFallback>
                  </Avatar>
                  <span className="flex min-w-0 flex-col leading-tight">
                    <span className="truncate font-medium">Ada Lovelace</span>
                    <span className="truncate text-xs text-muted-foreground">
                      ada@example.com
                    </span>
                  </span>
                  {chevrons}
                </DropdownMenuTrigger>
                <DropdownMenuContent side="top" align="start" className="w-56">
                  <DropdownMenuItem>Account</DropdownMenuItem>
                  <DropdownMenuItem>Billing</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>Log out</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>
      <SidebarInset>
        <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ms-1" />
          <Separator orientation="vertical" className="me-2 h-4" />
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="#">Acme Inc</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Dashboard</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </header>
        {/* Your page goes here. */}
        <div className="flex flex-1 flex-col gap-4 overflow-auto p-4">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="aspect-video rounded-xl bg-muted/50" />
            <div className="aspect-video rounded-xl bg-muted/50" />
            <div className="aspect-video rounded-xl bg-muted/50" />
          </div>
          <div className="min-h-64 flex-1 rounded-xl bg-muted/50" />
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}

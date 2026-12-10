import { IconPlaceholder } from "@/components/icon-placeholder"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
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

export default function SidebarFloatingExample() {
  // In an app, drop the classes on SidebarProvider and Sidebar: they keep this preview inside its box.
  return (
    <SidebarProvider className="relative h-80 min-h-0 overflow-hidden rounded-lg border">
      <Sidebar variant="floating" className="absolute h-full">
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Application</SidebarGroupLabel>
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
          <SidebarTrigger className="-ms-1" />
        </header>
        <div className="flex-1 p-4 pt-0">
          <div className="h-full rounded-xl bg-muted/50" />
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}

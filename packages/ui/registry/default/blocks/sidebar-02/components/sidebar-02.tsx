"use client"

import { IconPlaceholder } from "@/components/icon-placeholder"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/registry/default/ui/collapsible"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@/registry/default/ui/sidebar"

const nav = [
  {
    title: "Playground",
    open: true,
    icon: (
      <IconPlaceholder
        lucide="SquareTerminalIcon"
        tabler="IconTerminal2"
        hugeicons="ComputerTerminal01Icon"
        phosphor="TerminalWindowIcon"
        remixicon="RiTerminalBoxLine"
        aria-hidden="true"
      />
    ),
    items: ["History", "Starred", "Settings"],
  },
  {
    title: "Models",
    icon: (
      <IconPlaceholder
        lucide="BotIcon"
        tabler="IconRobot"
        hugeicons="RoboticIcon"
        phosphor="RobotIcon"
        remixicon="RiRobot2Line"
        aria-hidden="true"
      />
    ),
    items: ["Overview", "Fine-tuning", "Evaluations"],
  },
  {
    title: "Documentation",
    icon: (
      <IconPlaceholder
        lucide="BookOpenIcon"
        tabler="IconBook"
        hugeicons="BookOpen01Icon"
        phosphor="BookOpenIcon"
        remixicon="RiBookOpenLine"
        aria-hidden="true"
      />
    ),
    items: ["Introduction", "Get started", "Tutorials", "Changelog"],
  },
  {
    title: "Settings",
    icon: (
      <IconPlaceholder
        lucide="Settings2Icon"
        tabler="IconAdjustments"
        hugeicons="Settings02Icon"
        phosphor="SlidersHorizontalIcon"
        remixicon="RiEqualizerLine"
        aria-hidden="true"
      />
    ),
    items: ["General", "Team", "Billing", "Limits"],
  },
]

const active = "History"

export function Sidebar02() {
  return (
    // In an app, drop the classes on SidebarProvider and Sidebar: they keep this preview inside its box.
    <SidebarProvider className="relative h-160 min-h-0 overflow-hidden rounded-xl border">
      <Sidebar collapsible="icon" className="absolute h-full">
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton size="lg" render={<a href="#" />}>
                <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary font-semibold text-primary-foreground">
                  A
                </span>
                <span className="flex flex-col leading-tight">
                  <span className="font-medium">Acme AI</span>
                  <span className="text-xs text-muted-foreground">
                    Enterprise
                  </span>
                </span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarHeader>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Platform</SidebarGroupLabel>
            <SidebarMenu>
              {nav.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <Collapsible
                    defaultOpen={item.open}
                    className="group/collapsible"
                  >
                    <CollapsibleTrigger
                      render={<SidebarMenuButton tooltip={item.title} />}
                    >
                      {item.icon}
                      <span>{item.title}</span>
                      <IconPlaceholder
                        lucide="ChevronRightIcon"
                        tabler="IconChevronRight"
                        hugeicons="ArrowRight01Icon"
                        phosphor="CaretRightIcon"
                        remixicon="RiArrowRightSLine"
                        aria-hidden="true"
                        className="ms-auto transition-transform group-data-open/collapsible:rotate-90 rtl:rotate-180"
                      />
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <SidebarMenuSub>
                        {item.items.map((sub) => (
                          <SidebarMenuSubItem key={sub}>
                            <SidebarMenuSubButton
                              isActive={sub === active}
                              render={
                                <a
                                  href="#"
                                  aria-current={
                                    sub === active ? "page" : undefined
                                  }
                                />
                              }
                            >
                              <span>{sub}</span>
                            </SidebarMenuSubButton>
                          </SidebarMenuSubItem>
                        ))}
                      </SidebarMenuSub>
                    </CollapsibleContent>
                  </Collapsible>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        </SidebarContent>
        <SidebarRail />
      </Sidebar>
      <SidebarInset>
        <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ms-1" />
          <span className="text-sm font-medium">Playground · History</span>
        </header>
        {/* Your page goes here. */}
        <div className="flex flex-1 flex-col gap-4 overflow-auto p-4">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="aspect-video rounded-xl bg-muted/50" />
            <div className="aspect-video rounded-xl bg-muted/50" />
            <div className="aspect-video rounded-xl bg-muted/50" />
          </div>
          <div className="min-h-48 flex-1 rounded-xl bg-muted/50" />
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}

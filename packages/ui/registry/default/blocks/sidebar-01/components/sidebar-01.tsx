"use client"

import { useState } from "react"

import { IconPlaceholder } from "@/components/icon-placeholder"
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
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/registry/default/ui/dropdown-menu"
import { Separator } from "@/registry/default/ui/separator"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@/registry/default/ui/sidebar"

const versions = ["2.4.0", "2.3.1", "1.9.0"]

const sections = [
  {
    title: "Getting started",
    links: ["Introduction", "Installation", "Project structure", "Deploying"],
  },
  {
    title: "Building your app",
    links: ["Routing", "Data fetching", "Rendering", "Caching", "Styling"],
  },
  {
    title: "API reference",
    links: ["Components", "Functions", "Configuration", "CLI"],
  },
]

export function Sidebar01() {
  const [version, setVersion] = useState(versions[0])
  const [query, setQuery] = useState("")
  const [page, setPage] = useState("Data fetching")

  const matches = (link: string) =>
    link.toLowerCase().includes(query.trim().toLowerCase())
  const shown = sections
    .map((section) => ({ ...section, links: section.links.filter(matches) }))
    .filter((section) => section.links.length > 0)
  const section = sections.find((item) => item.links.includes(page))

  return (
    // In an app, drop the classes on SidebarProvider and Sidebar: they keep this preview inside its box.
    <SidebarProvider className="relative h-160 min-h-0 overflow-hidden rounded-xl border">
      <Sidebar className="absolute h-full">
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <DropdownMenu>
                <DropdownMenuTrigger render={<SidebarMenuButton size="lg" />}>
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground">
                    <IconPlaceholder
                      lucide="BookOpenIcon"
                      tabler="IconBook"
                      hugeicons="BookOpen01Icon"
                      phosphor="BookOpenIcon"
                      remixicon="RiBookOpenLine"
                      aria-hidden="true"
                      className="size-4"
                    />
                  </span>
                  <span className="flex flex-col leading-tight">
                    <span className="font-medium">Documentation</span>
                    <span className="text-xs text-muted-foreground">
                      v{version}
                    </span>
                  </span>
                  <IconPlaceholder
                    lucide="ChevronsUpDownIcon"
                    tabler="IconSelector"
                    hugeicons="UnfoldMoreIcon"
                    phosphor="CaretUpDownIcon"
                    remixicon="RiExpandUpDownLine"
                    aria-hidden="true"
                    className="ms-auto"
                  />
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="start"
                  className="w-(--anchor-width)"
                >
                  <DropdownMenuRadioGroup
                    value={version}
                    onValueChange={setVersion}
                  >
                    {versions.map((item) => (
                      <DropdownMenuRadioItem key={item} value={item}>
                        v{item}
                      </DropdownMenuRadioItem>
                    ))}
                  </DropdownMenuRadioGroup>
                </DropdownMenuContent>
              </DropdownMenu>
            </SidebarMenuItem>
          </SidebarMenu>
          <form
            role="search"
            className="relative"
            onSubmit={(event) => event.preventDefault()}
          >
            <SidebarInput
              aria-label="Search the docs"
              placeholder="Search the docs…"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="ps-8"
            />
            <IconPlaceholder
              lucide="SearchIcon"
              tabler="IconSearch"
              hugeicons="Search01Icon"
              phosphor="MagnifyingGlassIcon"
              remixicon="RiSearchLine"
              aria-hidden="true"
              className="pointer-events-none absolute inset-s-2 top-1/2 size-4 -translate-y-1/2 opacity-50 select-none"
            />
          </form>
        </SidebarHeader>
        <SidebarContent>
          {shown.map((item) => (
            <SidebarGroup key={item.title}>
              <SidebarGroupLabel>{item.title}</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {item.links.map((link) => (
                    <SidebarMenuItem key={link}>
                      <SidebarMenuButton
                        isActive={link === page}
                        // Swap the anchor for your router's Link and drop preventDefault.
                        onClick={(event) => {
                          event.preventDefault()
                          setPage(link)
                        }}
                        render={
                          <a
                            href="#"
                            aria-current={link === page ? "page" : undefined}
                          />
                        }
                      >
                        {link}
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ))}
          {shown.length === 0 && (
            <p className="px-4 py-2 text-sm text-muted-foreground">
              No pages match “{query}”.
            </p>
          )}
        </SidebarContent>
        <SidebarRail />
      </Sidebar>
      <SidebarInset>
        <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ms-1" />
          <Separator orientation="vertical" className="me-2 h-4" />
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="#">{section?.title}</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{page}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </header>
        {/* Your page goes here. */}
        <div className="flex flex-1 flex-col gap-4 overflow-auto p-6">
          <h2 className="font-heading text-2xl font-semibold tracking-tight">
            {page}
          </h2>
          <div className="h-4 w-2/3 rounded bg-muted/50" />
          <div className="h-4 w-1/2 rounded bg-muted/50" />
          <div className="min-h-48 flex-1 rounded-xl bg-muted/50" />
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}

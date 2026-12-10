import { IconPlaceholder } from "@/components/icon-placeholder"
import {
  Sidebar,
  SidebarHeader,
  SidebarInput,
  SidebarProvider,
} from "@/registry/default/ui/sidebar"

export default function SidebarInputExample() {
  // collapsible="none" and the classes keep this preview inline and inside its box.
  return (
    <SidebarProvider className="min-h-0 w-auto">
      <Sidebar collapsible="none" className="h-72 rounded-lg border">
        <SidebarHeader>
          <form role="search" className="relative">
            <SidebarInput
              aria-label="Search the docs"
              placeholder="Search the docs…"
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
      </Sidebar>
    </SidebarProvider>
  )
}

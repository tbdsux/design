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
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/registry/default/ui/sidebar"

export default function SidebarGroupCollapsibleExample() {
  // collapsible="none" and the classes keep this preview inline and inside its box.
  return (
    <SidebarProvider className="min-h-0 w-auto">
      <Sidebar collapsible="none" className="h-72 rounded-lg border">
        <SidebarContent>
          <Collapsible defaultOpen className="group/collapsible">
            <SidebarGroup>
              <SidebarGroupLabel render={<CollapsibleTrigger />}>
                Help
                <IconPlaceholder
                  lucide="ChevronDownIcon"
                  tabler="IconChevronDown"
                  hugeicons="ArrowDown01Icon"
                  phosphor="CaretDownIcon"
                  remixicon="RiArrowDownSLine"
                  aria-hidden="true"
                  className="ms-auto transition-transform group-data-open/collapsible:rotate-180"
                />
              </SidebarGroupLabel>
              <CollapsibleContent>
                <SidebarGroupContent>
                  <SidebarMenu>
                    <SidebarMenuItem>
                      <SidebarMenuButton render={<a href="#" />}>
                        <IconPlaceholder
                          lucide="LifeBuoyIcon"
                          tabler="IconLifebuoy"
                          hugeicons="LifebuoyIcon"
                          phosphor="LifebuoyIcon"
                          remixicon="RiLifebuoyLine"
                          aria-hidden="true"
                        />
                        <span>Support</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton render={<a href="#" />}>
                        <IconPlaceholder
                          lucide="SendIcon"
                          tabler="IconSend"
                          hugeicons="SentIcon"
                          phosphor="PaperPlaneTiltIcon"
                          remixicon="RiSendPlaneLine"
                          aria-hidden="true"
                        />
                        <span>Feedback</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  </SidebarMenu>
                </SidebarGroupContent>
              </CollapsibleContent>
            </SidebarGroup>
          </Collapsible>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  )
}

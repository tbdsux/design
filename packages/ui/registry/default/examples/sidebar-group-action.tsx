import { IconPlaceholder } from "@/components/icon-placeholder"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/registry/default/ui/sidebar"

const projects = [
  {
    name: "Design Engineering",
    icon: (
      <IconPlaceholder
        lucide="FrameIcon"
        tabler="IconFrame"
        hugeicons="CropIcon"
        phosphor="FrameCornersIcon"
        remixicon="RiCropLine"
        aria-hidden="true"
      />
    ),
  },
  {
    name: "Sales & Marketing",
    icon: (
      <IconPlaceholder
        lucide="PieChartIcon"
        tabler="IconChartPie"
        hugeicons="PieChartIcon"
        phosphor="ChartPieIcon"
        remixicon="RiPieChartLine"
        aria-hidden="true"
      />
    ),
  },
  {
    name: "Travel",
    icon: (
      <IconPlaceholder
        lucide="MapIcon"
        tabler="IconMap"
        hugeicons="MapsIcon"
        phosphor="MapTrifoldIcon"
        remixicon="RiMapLine"
        aria-hidden="true"
      />
    ),
  },
]

export default function SidebarGroupActionExample() {
  // collapsible="none" and the classes keep this preview inline and inside its box.
  return (
    <SidebarProvider className="min-h-0 w-auto">
      <Sidebar collapsible="none" className="h-72 rounded-lg border">
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Projects</SidebarGroupLabel>
            <SidebarGroupAction title="Add Project">
              <IconPlaceholder
                lucide="PlusIcon"
                tabler="IconPlus"
                hugeicons="PlusSignIcon"
                phosphor="PlusIcon"
                remixicon="RiAddLine"
                aria-hidden="true"
              />
              <span className="sr-only">Add Project</span>
            </SidebarGroupAction>
            <SidebarGroupContent>
              <SidebarMenu>
                {projects.map((project) => (
                  <SidebarMenuItem key={project.name}>
                    <SidebarMenuButton render={<a href="#" />}>
                      {project.icon}
                      <span>{project.name}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
      </Sidebar>
    </SidebarProvider>
  )
}

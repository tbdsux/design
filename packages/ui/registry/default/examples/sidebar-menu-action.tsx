import { IconPlaceholder } from "@/components/icon-placeholder"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/registry/default/ui/dropdown-menu"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuAction,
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

export default function SidebarMenuActionExample() {
  // collapsible="none" and the classes keep this preview inline and inside its box.
  return (
    <SidebarProvider className="min-h-0 w-auto">
      <Sidebar collapsible="none" className="h-72 rounded-lg border">
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Projects</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {projects.map((project) => (
                  <SidebarMenuItem key={project.name}>
                    <SidebarMenuButton render={<a href="#" />}>
                      {project.icon}
                      <span>{project.name}</span>
                    </SidebarMenuButton>
                    <DropdownMenu>
                      <DropdownMenuTrigger
                        render={<SidebarMenuAction showOnHover />}
                      >
                        <IconPlaceholder
                          lucide="MoreHorizontalIcon"
                          tabler="IconDots"
                          hugeicons="MoreHorizontalCircle01Icon"
                          phosphor="DotsThreeIcon"
                          remixicon="RiMoreLine"
                          aria-hidden="true"
                        />
                        <span className="sr-only">More for {project.name}</span>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent
                        className="w-fit"
                        side="inline-end"
                        align="start"
                      >
                        <DropdownMenuItem>
                          <IconPlaceholder
                            lucide="FolderIcon"
                            tabler="IconFolder"
                            hugeicons="Folder01Icon"
                            phosphor="FolderIcon"
                            remixicon="RiFolderLine"
                            aria-hidden="true"
                          />
                          View Project
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <IconPlaceholder
                            lucide="ShareIcon"
                            tabler="IconShare"
                            hugeicons="Share03Icon"
                            phosphor="ShareIcon"
                            remixicon="RiShareLine"
                            aria-hidden="true"
                          />
                          Share Project
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem variant="destructive">
                          <IconPlaceholder
                            lucide="Trash2Icon"
                            tabler="IconTrash"
                            hugeicons="Delete02Icon"
                            phosphor="TrashIcon"
                            remixicon="RiDeleteBinLine"
                            aria-hidden="true"
                          />
                          Delete Project
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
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

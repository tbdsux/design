"use client"

import { Fragment, useState, type ReactNode } from "react"

import { IconPlaceholder } from "@/components/icon-placeholder"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/registry/default/ui/breadcrumb"
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarInset,
  SidebarProvider,
  SidebarRail,
  SidebarTrigger,
} from "@/registry/default/ui/sidebar"
import { Tree, TreeItem } from "@/registry/default/ui/tree-view"

type Node = { name: string; children?: Node[] }

const files: Node[] = [
  {
    name: "app",
    children: [
      { name: "dashboard", children: [{ name: "page.tsx" }] },
      { name: "layout.tsx" },
      { name: "page.tsx" },
    ],
  },
  {
    name: "components",
    children: [
      { name: "ui", children: [{ name: "button.tsx" }, { name: "card.tsx" }] },
      { name: "site-header.tsx" },
    ],
  },
  { name: "lib", children: [{ name: "utils.ts" }] },
  { name: "package.json" },
  { name: "README.md" },
]

const openFolders = new Set(["app", "components", "components/ui"])

// A function, not a component: Tree reads its items as direct children.
function renderNodes(nodes: Node[], parent = ""): ReactNode[] {
  return nodes.map((node) => {
    const path = parent ? `${parent}/${node.name}` : node.name
    return node.children ? (
      <TreeItem
        key={path}
        value={path}
        defaultOpen={openFolders.has(path)}
        label={
          <>
            <IconPlaceholder
              lucide="FolderIcon"
              tabler="IconFolder"
              hugeicons="Folder01Icon"
              phosphor="FolderIcon"
              remixicon="RiFolderLine"
              aria-hidden="true"
            />
            {node.name}
          </>
        }
      >
        {renderNodes(node.children, path)}
      </TreeItem>
    ) : (
      <TreeItem
        key={path}
        value={path}
        label={
          <>
            <IconPlaceholder
              lucide="FileIcon"
              tabler="IconFile"
              hugeicons="File01Icon"
              phosphor="FileIcon"
              remixicon="RiFileLine"
              aria-hidden="true"
            />
            {node.name}
          </>
        }
      />
    )
  })
}

// Widths for the placeholder code lines.
const lines = [40, 64, 0, 52, 72, 80, 36, 0, 60, 44, 68, 28, 0, 48]

export function Sidebar03() {
  const [selected, setSelected] = useState("components/ui/button.tsx")
  const [open, setOpen] = useState(selected)

  return (
    // In an app, drop the classes on SidebarProvider and Sidebar: they keep this preview inside its box.
    <SidebarProvider className="relative h-160 min-h-0 overflow-hidden rounded-xl border">
      <Sidebar className="absolute h-full">
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Explorer</SidebarGroupLabel>
            <SidebarGroupAction title="New file">
              <IconPlaceholder
                lucide="FilePlusIcon"
                tabler="IconFilePlus"
                hugeicons="FileAddIcon"
                phosphor="FilePlusIcon"
                remixicon="RiFileAddLine"
                aria-hidden="true"
              />
              <span className="sr-only">New file</span>
            </SidebarGroupAction>
            <SidebarGroupContent>
              <Tree
                aria-label="Files"
                value={selected}
                onValueChange={(path) => {
                  setSelected(path)
                  // Folders only expand; files open in the editor.
                  // shortcut: a dot in the name marks a file, look the path up in your data if folders can have dots.
                  if (path.split("/").pop()!.includes(".")) setOpen(path)
                }}
              >
                {renderNodes(files)}
              </Tree>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarRail />
      </Sidebar>
      <SidebarInset>
        <header className="flex h-12 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ms-1" />
          <Breadcrumb>
            <BreadcrumbList>
              {open.split("/").map((segment, index, all) => (
                <Fragment key={index}>
                  {index > 0 && <BreadcrumbSeparator />}
                  <BreadcrumbItem>
                    {index === all.length - 1 ? (
                      <BreadcrumbPage>{segment}</BreadcrumbPage>
                    ) : (
                      segment
                    )}
                  </BreadcrumbItem>
                </Fragment>
              ))}
            </BreadcrumbList>
          </Breadcrumb>
        </header>
        {/* Your editor or file preview goes here. */}
        <div
          aria-hidden="true"
          className="flex flex-1 flex-col gap-2 overflow-auto p-4 font-mono text-xs text-muted-foreground"
        >
          {lines.map((width, index) => (
            <div key={index} className="flex items-center gap-4">
              <span className="w-6 text-end tabular-nums">{index + 1}</span>
              {width > 0 && (
                <span
                  className="h-3 rounded bg-muted"
                  style={{ width: `${width}%` }}
                />
              )}
            </div>
          ))}
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}

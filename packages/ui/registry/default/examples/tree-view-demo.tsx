import { IconPlaceholder } from "@/components/icon-placeholder"
import { Tree, TreeItem } from "@/registry/default/ui/tree-view"

function Folder({ name }: { name: string }) {
  return (
    <>
      <IconPlaceholder
        lucide="FolderIcon"
        tabler="IconFolder"
        hugeicons="Folder01Icon"
        phosphor="FolderIcon"
        remixicon="RiFolderLine"
        aria-hidden="true"
      />
      {name}
    </>
  )
}

function File({ name }: { name: string }) {
  return (
    <>
      <IconPlaceholder
        lucide="FileIcon"
        tabler="IconFile"
        hugeicons="File01Icon"
        phosphor="FileIcon"
        remixicon="RiFileLine"
        aria-hidden="true"
      />
      {name}
    </>
  )
}

export default function TreeViewDemo() {
  return (
    <Tree aria-label="Files" defaultValue="button.tsx" className="max-w-xs">
      <TreeItem value="app" label={<Folder name="app" />}>
        <TreeItem value="layout.tsx" label={<File name="layout.tsx" />} />
        <TreeItem value="page.tsx" label={<File name="page.tsx" />} />
      </TreeItem>
      <TreeItem
        value="components"
        label={<Folder name="components" />}
        defaultOpen
      >
        <TreeItem value="ui" label={<Folder name="ui" />} defaultOpen>
          <TreeItem value="button.tsx" label={<File name="button.tsx" />} />
          <TreeItem value="card.tsx" label={<File name="card.tsx" />} />
        </TreeItem>
        <TreeItem value="theme.tsx" label={<File name="theme.tsx" />} />
      </TreeItem>
      <TreeItem value="package.json" label={<File name="package.json" />} />
    </Tree>
  )
}

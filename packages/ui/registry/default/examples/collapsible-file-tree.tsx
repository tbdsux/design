import { IconPlaceholder } from "@/components/icon-placeholder"
import { Button } from "@/registry/default/ui/button"
import { Card, CardContent } from "@/registry/default/ui/card"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/registry/default/ui/collapsible"

type FileTreeItem = { name: string; items?: FileTreeItem[] }

const fileTree: FileTreeItem[] = [
  {
    name: "components",
    items: [
      {
        name: "ui",
        items: [
          { name: "button.tsx" },
          { name: "card.tsx" },
          { name: "dialog.tsx" },
          { name: "input.tsx" },
        ],
      },
      { name: "login-form.tsx" },
      { name: "register-form.tsx" },
    ],
  },
  {
    name: "lib",
    items: [{ name: "utils.ts" }, { name: "api.ts" }],
  },
  {
    name: "hooks",
    items: [{ name: "use-media-query.ts" }, { name: "use-debounce.ts" }],
  },
  { name: "app.tsx" },
  { name: "layout.tsx" },
  { name: "package.json" },
  { name: "README.md" },
]

function renderItem(item: FileTreeItem) {
  if (item.items) {
    return (
      <Collapsible key={item.name}>
        <CollapsibleTrigger
          render={
            <Button
              variant="ghost"
              size="sm"
              className="w-full justify-start"
            />
          }
        >
          <IconPlaceholder
            lucide="ChevronRightIcon"
            tabler="IconChevronRight"
            hugeicons="ArrowRight01Icon"
            phosphor="CaretRightIcon"
            remixicon="RiArrowRightSLine"
            aria-hidden="true"
            className="transition-transform group-data-panel-open/button:rotate-90"
          />
          <IconPlaceholder
            lucide="FolderIcon"
            tabler="IconFolder"
            hugeicons="Folder01Icon"
            phosphor="FolderIcon"
            remixicon="RiFolderLine"
            aria-hidden="true"
          />
          {item.name}
        </CollapsibleTrigger>
        <CollapsibleContent className="mt-1 ml-5 flex flex-col gap-1">
          {item.items.map(renderItem)}
        </CollapsibleContent>
      </Collapsible>
    )
  }

  return (
    <Button
      key={item.name}
      variant="link"
      size="sm"
      className="w-full justify-start text-foreground"
    >
      <IconPlaceholder
        lucide="FileIcon"
        tabler="IconFile"
        hugeicons="File01Icon"
        phosphor="FileIcon"
        remixicon="RiFileLine"
        aria-hidden="true"
      />
      {item.name}
    </Button>
  )
}

export default function CollapsibleFileTree() {
  return (
    <Card className="w-full max-w-64" size="sm">
      <CardContent className="flex flex-col gap-1">
        {fileTree.map(renderItem)}
      </CardContent>
    </Card>
  )
}

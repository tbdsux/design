import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@/registry/default/ui/context-menu"

const sides = ["top", "right", "bottom", "left"] as const

export default function ContextMenuSide() {
  return (
    <div className="grid w-full max-w-md grid-cols-2 gap-4">
      {sides.map((side) => (
        <ContextMenu key={side}>
          <ContextMenuTrigger className="flex h-24 items-center justify-center rounded-xl border border-dashed text-sm">
            Right click ({side})
          </ContextMenuTrigger>
          <ContextMenuContent side={side} className="w-40">
            <ContextMenuItem>Copy</ContextMenuItem>
            <ContextMenuItem>Paste</ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
      ))}
    </div>
  )
}

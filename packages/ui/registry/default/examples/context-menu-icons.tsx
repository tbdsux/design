import { IconPlaceholder } from "@/components/icon-placeholder"
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from "@/registry/default/ui/context-menu"

export default function ContextMenuIcons() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="flex aspect-video w-full max-w-xs items-center justify-center rounded-xl border border-dashed text-sm">
        Right click here
      </ContextMenuTrigger>
      <ContextMenuContent className="w-48">
        <ContextMenuItem>
          <IconPlaceholder
            lucide="ScissorsIcon"
            tabler="IconScissors"
            hugeicons="ScissorIcon"
            phosphor="ScissorsIcon"
            remixicon="RiScissorsLine"
            aria-hidden="true"
          />
          Cut
        </ContextMenuItem>
        <ContextMenuItem>
          <IconPlaceholder
            lucide="CopyIcon"
            tabler="IconCopy"
            hugeicons="Copy01Icon"
            phosphor="CopyIcon"
            remixicon="RiFileCopyLine"
            aria-hidden="true"
          />
          Copy
        </ContextMenuItem>
        <ContextMenuItem>
          <IconPlaceholder
            lucide="ClipboardPasteIcon"
            tabler="IconClipboard"
            hugeicons="ClipboardIcon"
            phosphor="ClipboardIcon"
            remixicon="RiClipboardLine"
            aria-hidden="true"
          />
          Paste
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}

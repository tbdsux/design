import { IconPlaceholder } from "@/components/icon-placeholder"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/registry/default/ui/command"

export default function CommandGroups() {
  return (
    <Command label="Editor commands" className="max-w-sm rounded-lg border">
      <CommandInput placeholder="Type a command..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="File">
          <CommandItem>
            <IconPlaceholder
              lucide="FilePlusIcon"
              tabler="IconFilePlus"
              hugeicons="FileAddIcon"
              phosphor="FilePlusIcon"
              remixicon="RiFileAddLine"
              aria-hidden="true"
            />
            New file
            <CommandShortcut>⌘N</CommandShortcut>
          </CommandItem>
          <CommandItem>
            <IconPlaceholder
              lucide="FolderPlusIcon"
              tabler="IconFolderPlus"
              hugeicons="FolderAddIcon"
              phosphor="FolderPlusIcon"
              remixicon="RiFolderAddLine"
              aria-hidden="true"
            />
            New folder
            <CommandShortcut>⇧⌘N</CommandShortcut>
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Edit">
          <CommandItem>
            <IconPlaceholder
              lucide="ScissorsIcon"
              tabler="IconScissors"
              hugeicons="ScissorIcon"
              phosphor="ScissorsIcon"
              remixicon="RiScissorsLine"
              aria-hidden="true"
            />
            Cut
            <CommandShortcut>⌘X</CommandShortcut>
          </CommandItem>
          <CommandItem>
            <IconPlaceholder
              lucide="CopyIcon"
              tabler="IconCopy"
              hugeicons="Copy01Icon"
              phosphor="CopyIcon"
              remixicon="RiFileCopyLine"
              aria-hidden="true"
            />
            Copy
            <CommandShortcut>⌘C</CommandShortcut>
          </CommandItem>
          <CommandItem>
            <IconPlaceholder
              lucide="ClipboardPasteIcon"
              tabler="IconClipboard"
              hugeicons="ClipboardIcon"
              phosphor="ClipboardIcon"
              remixicon="RiClipboardLine"
              aria-hidden="true"
            />
            Paste
            <CommandShortcut>⌘V</CommandShortcut>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  )
}

import { IconPlaceholder } from "@/components/icon-placeholder"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/registry/default/ui/dropdown-menu"
import {
  Toolbar,
  ToolbarButton,
  ToolbarSeparator,
} from "@/registry/default/ui/toolbar"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/registry/default/ui/tooltip"

export default function ToolbarMenu() {
  return (
    <Toolbar aria-label="Editor">
      <Tooltip>
        <TooltipTrigger render={<ToolbarButton aria-label="Undo" />}>
          <IconPlaceholder
            lucide="Undo2Icon"
            tabler="IconArrowBackUp"
            hugeicons="UndoIcon"
            phosphor="ArrowUUpLeftIcon"
            remixicon="RiArrowGoBackLine"
            aria-hidden="true"
          />
        </TooltipTrigger>
        <TooltipContent>Undo</TooltipContent>
      </Tooltip>
      <Tooltip>
        <TooltipTrigger render={<ToolbarButton aria-label="Redo" disabled />}>
          <IconPlaceholder
            lucide="Redo2Icon"
            tabler="IconArrowForwardUp"
            hugeicons="RedoIcon"
            phosphor="ArrowUUpRightIcon"
            remixicon="RiArrowGoForwardLine"
            aria-hidden="true"
          />
        </TooltipTrigger>
        <TooltipContent>Nothing to redo</TooltipContent>
      </Tooltip>
      <ToolbarSeparator />
      <DropdownMenu>
        <ToolbarButton render={<DropdownMenuTrigger />}>
          Inter
          <IconPlaceholder
            lucide="ChevronDownIcon"
            tabler="IconChevronDown"
            hugeicons="ArrowDown01Icon"
            phosphor="CaretDownIcon"
            remixicon="RiArrowDownSLine"
            aria-hidden="true"
            data-icon="inline-end"
          />
        </ToolbarButton>
        <DropdownMenuContent>
          <DropdownMenuItem>Inter</DropdownMenuItem>
          <DropdownMenuItem>Georgia</DropdownMenuItem>
          <DropdownMenuItem>JetBrains Mono</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </Toolbar>
  )
}

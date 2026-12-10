import { IconPlaceholder } from "@/components/icon-placeholder"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/registry/default/ui/toggle-group"
import {
  Toolbar,
  ToolbarButton,
  ToolbarLink,
  ToolbarSeparator,
} from "@/registry/default/ui/toolbar"

export default function ToolbarDemo() {
  return (
    <Toolbar aria-label="Formatting">
      <ToggleGroup multiple spacing={1} aria-label="Text style">
        <ToolbarButton
          render={<ToggleGroupItem value="bold" aria-label="Bold" />}
        >
          <IconPlaceholder
            lucide="BoldIcon"
            tabler="IconBold"
            hugeicons="TextBoldIcon"
            phosphor="TextBIcon"
            remixicon="RiBold"
            aria-hidden="true"
          />
        </ToolbarButton>
        <ToolbarButton
          render={<ToggleGroupItem value="italic" aria-label="Italic" />}
        >
          <IconPlaceholder
            lucide="ItalicIcon"
            tabler="IconItalic"
            hugeicons="TextItalicIcon"
            phosphor="TextItalicIcon"
            remixicon="RiItalic"
            aria-hidden="true"
          />
        </ToolbarButton>
        <ToolbarButton
          render={<ToggleGroupItem value="underline" aria-label="Underline" />}
        >
          <IconPlaceholder
            lucide="UnderlineIcon"
            tabler="IconUnderline"
            hugeicons="TextUnderlineIcon"
            phosphor="TextUnderlineIcon"
            remixicon="RiUnderline"
            aria-hidden="true"
          />
        </ToolbarButton>
      </ToggleGroup>
      <ToolbarSeparator />
      <ToggleGroup defaultValue={["left"]} spacing={1} aria-label="Alignment">
        <ToolbarButton
          render={<ToggleGroupItem value="left" aria-label="Align left" />}
        >
          <IconPlaceholder
            lucide="AlignLeftIcon"
            tabler="IconAlignLeft"
            hugeicons="TextAlignLeftIcon"
            phosphor="TextAlignLeftIcon"
            remixicon="RiAlignLeft"
            aria-hidden="true"
          />
        </ToolbarButton>
        <ToolbarButton
          render={<ToggleGroupItem value="center" aria-label="Align center" />}
        >
          <IconPlaceholder
            lucide="AlignCenterIcon"
            tabler="IconAlignCenter"
            hugeicons="TextAlignCenterIcon"
            phosphor="TextAlignCenterIcon"
            remixicon="RiAlignCenter"
            aria-hidden="true"
          />
        </ToolbarButton>
        <ToolbarButton
          render={<ToggleGroupItem value="right" aria-label="Align right" />}
        >
          <IconPlaceholder
            lucide="AlignRightIcon"
            tabler="IconAlignRight"
            hugeicons="TextAlignRightIcon"
            phosphor="TextAlignRightIcon"
            remixicon="RiAlignRight"
            aria-hidden="true"
          />
        </ToolbarButton>
      </ToggleGroup>
      <ToolbarSeparator />
      <ToolbarLink href="#">Edited 51m ago</ToolbarLink>
    </Toolbar>
  )
}

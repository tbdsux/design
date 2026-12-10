import { IconPlaceholder } from "@/components/icon-placeholder"
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/registry/default/ui/toggle-group"
import {
  Toolbar,
  ToolbarButton,
  ToolbarSeparator,
} from "@/registry/default/ui/toolbar"

const tools = [
  {
    value: "select",
    label: "Select",
    icon: (
      <IconPlaceholder
        lucide="MousePointer2Icon"
        tabler="IconPointer"
        hugeicons="Cursor01Icon"
        phosphor="CursorIcon"
        remixicon="RiCursorLine"
        aria-hidden="true"
      />
    ),
  },
  {
    value: "hand",
    label: "Hand",
    icon: (
      <IconPlaceholder
        lucide="HandIcon"
        tabler="IconHandStop"
        hugeicons="HandGripIcon"
        phosphor="HandIcon"
        remixicon="RiHand"
        aria-hidden="true"
      />
    ),
  },
  {
    value: "pen",
    label: "Pen",
    icon: (
      <IconPlaceholder
        lucide="PenToolIcon"
        tabler="IconVectorBezier"
        hugeicons="PenTool01Icon"
        phosphor="PenNibIcon"
        remixicon="RiPenNibLine"
        aria-hidden="true"
      />
    ),
  },
  {
    value: "shape",
    label: "Shape",
    icon: (
      <IconPlaceholder
        lucide="SquareIcon"
        tabler="IconSquare"
        hugeicons="SquareIcon"
        phosphor="SquareIcon"
        remixicon="RiCheckboxBlankLine"
        aria-hidden="true"
      />
    ),
  },
]

export default function ToolbarVertical() {
  return (
    <Toolbar orientation="vertical" aria-label="Tools">
      <ToggleGroup
        orientation="vertical"
        spacing={1}
        defaultValue={["select"]}
        aria-label="Tool"
      >
        {tools.map(({ value, label, icon }) => (
          <ToolbarButton
            key={value}
            render={<ToggleGroupItem value={value} aria-label={label} />}
          >
            {icon}
          </ToolbarButton>
        ))}
      </ToggleGroup>
      <ToolbarSeparator />
      <ToolbarButton aria-label="Add text">
        <IconPlaceholder
          lucide="TypeIcon"
          tabler="IconTypography"
          hugeicons="TextIcon"
          phosphor="TextTIcon"
          remixicon="RiText"
          aria-hidden="true"
        />
      </ToolbarButton>
    </Toolbar>
  )
}

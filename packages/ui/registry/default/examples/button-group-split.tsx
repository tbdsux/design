import { IconPlaceholder } from "@/components/icon-placeholder"
import { Button } from "@/registry/default/ui/button"
import {
  ButtonGroup,
  ButtonGroupSeparator,
} from "@/registry/default/ui/button-group"

export default function ButtonGroupSplit() {
  return (
    <ButtonGroup aria-label="Merge">
      <Button>Merge pull request</Button>
      <ButtonGroupSeparator />
      <Button size="icon" aria-label="More merge options">
        <IconPlaceholder
          lucide="ChevronDownIcon"
          tabler="IconChevronDown"
          hugeicons="ArrowDown01Icon"
          phosphor="CaretDownIcon"
          remixicon="RiArrowDownSLine"
          aria-hidden="true"
        />
      </Button>
    </ButtonGroup>
  )
}

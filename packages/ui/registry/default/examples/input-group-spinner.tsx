import { IconPlaceholder } from "@/components/icon-placeholder"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from "@/registry/default/ui/input-group"

export default function InputGroupSpinner() {
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <InputGroup>
        <InputGroupInput defaultValue="acme" aria-label="Workspace name" />
        <InputGroupAddon align="inline-end">
          <IconPlaceholder
            lucide="Loader2Icon"
            tabler="IconLoader2"
            hugeicons="Loading03Icon"
            phosphor="SpinnerIcon"
            remixicon="RiLoader4Line"
            aria-hidden="true"
            className="animate-spin"
          />
          <InputGroupText>Checking...</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput placeholder="Saving..." aria-label="Note" disabled />
        <InputGroupAddon>
          <IconPlaceholder
            lucide="Loader2Icon"
            tabler="IconLoader2"
            hugeicons="Loading03Icon"
            phosphor="SpinnerIcon"
            remixicon="RiLoader4Line"
            aria-hidden="true"
            className="animate-spin"
          />
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}

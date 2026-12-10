import { IconPlaceholder } from "@/components/icon-placeholder"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
  InputGroupTextarea,
} from "@/registry/default/ui/input-group"

export default function InputGroupTextareaExample() {
  return (
    <div className="w-full max-w-md">
      <InputGroup>
        <InputGroupTextarea
          className="min-h-32 font-mono"
          defaultValue={'console.log("Hello, world")'}
          aria-label="Script"
        />
        <InputGroupAddon align="block-start" className="border-b">
          <InputGroupText className="font-mono">
            <IconPlaceholder
              lucide="FileCodeIcon"
              tabler="IconFileCode"
              hugeicons="FileCodeIcon"
              phosphor="FileCodeIcon"
              remixicon="RiFileCodeLine"
              aria-hidden="true"
            />
            script.js
          </InputGroupText>
          <InputGroupButton
            size="icon-xs"
            className="ml-auto"
            aria-label="Copy code"
          >
            <IconPlaceholder
              lucide="CopyIcon"
              tabler="IconCopy"
              hugeicons="Copy01Icon"
              phosphor="CopyIcon"
              remixicon="RiFileCopyLine"
              aria-hidden="true"
            />
          </InputGroupButton>
        </InputGroupAddon>
        <InputGroupAddon align="block-end" className="border-t">
          <InputGroupText>Line 1, Column 1</InputGroupText>
          <InputGroupButton variant="default" className="ml-auto">
            Run{" "}
            <IconPlaceholder
              lucide="PlayIcon"
              tabler="IconPlayerPlay"
              hugeicons="PlayIcon"
              phosphor="PlayIcon"
              remixicon="RiPlayLine"
              aria-hidden="true"
            />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}

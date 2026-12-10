import { IconPlaceholder } from "@/components/icon-placeholder"
import { Button } from "@/registry/default/ui/button"

export default function ButtonLoading() {
  return (
    <Button variant="outline" disabled focusableWhenDisabled>
      <IconPlaceholder
        lucide="Loader2Icon"
        tabler="IconLoader2"
        hugeicons="Loading03Icon"
        phosphor="SpinnerIcon"
        remixicon="RiLoader4Line"
        aria-hidden="true"
        data-icon="inline-start"
        className="animate-spin"
      />
      Saving
    </Button>
  )
}

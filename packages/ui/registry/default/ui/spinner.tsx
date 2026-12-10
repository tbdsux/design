import { cn } from "cn"

import { IconPlaceholder } from "@/components/icon-placeholder"

function Spinner({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <IconPlaceholder
      lucide="Loader2Icon"
      tabler="IconLoader2"
      hugeicons="Loading03Icon"
      phosphor="SpinnerIcon"
      remixicon="RiLoader4Line"
      data-slot="spinner"
      role="status"
      aria-label="Loading"
      className={cn("size-4 animate-spin", className)}
      {...props}
    />
  )
}

export { Spinner }

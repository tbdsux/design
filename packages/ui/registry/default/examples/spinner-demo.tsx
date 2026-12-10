import { Spinner } from "@/registry/default/ui/spinner"

export default function SpinnerDemo() {
  return (
    <div className="flex w-full max-w-xs items-center gap-3 rounded-lg bg-muted p-3 text-sm">
      <Spinner />
      <span className="flex-1 truncate font-medium">Processing payment...</span>
      <span className="tabular-nums">$100.00</span>
    </div>
  )
}

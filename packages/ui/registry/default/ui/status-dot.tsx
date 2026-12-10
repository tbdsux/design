import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const statusDotVariants = cva(
  "relative inline-flex size-2 shrink-0 rounded-full",
  {
    variants: {
      status: {
        online: "bg-success",
        away: "bg-warning",
        busy: "bg-destructive",
        offline: "bg-muted-foreground/50",
      },
    },
    defaultVariants: {
      status: "online",
    },
  }
)

const labels = {
  online: "Online",
  away: "Away",
  busy: "Busy",
  offline: "Offline",
}

// An image named after its status. Next to text that already says it, pass aria-hidden.
function StatusDot({
  className,
  status = "online",
  pulse = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof statusDotVariants> & { pulse?: boolean }) {
  return (
    <span
      data-slot="status-dot"
      data-status={status}
      role="img"
      aria-label={labels[status ?? "online"]}
      className={cn(statusDotVariants({ status }), className)}
      {...props}
    >
      {pulse && (
        <span className="absolute inset-0 animate-ping rounded-full bg-inherit opacity-75 motion-reduce:hidden" />
      )}
    </span>
  )
}

export { StatusDot, statusDotVariants }

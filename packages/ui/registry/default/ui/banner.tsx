"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

import { IconPlaceholder } from "@/components/icon-placeholder"
import { Button } from "@/registry/default/ui/button"

const bannerVariants = cva(
  "flex w-full items-center gap-3 px-4 py-2 text-sm has-data-[slot=banner-close]:pe-2 [&_a]:font-medium [&_a]:underline [&_a]:underline-offset-3 [&>svg]:pointer-events-none [&>svg]:shrink-0 [&>svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground",
        secondary: "border-b bg-muted text-foreground",
      },
      // Comes after variant, so a tone's colors replace the variant's.
      tone: {
        neutral: "",
        info: "border-b border-info/20 bg-info/10 text-info dark:bg-info/20",
        success:
          "border-b border-success/20 bg-success/10 text-success dark:bg-success/20",
        warning:
          "border-b border-warning/20 bg-warning/10 text-warning dark:bg-warning/20",
        destructive:
          "border-b border-destructive/20 bg-destructive/10 text-destructive dark:bg-destructive/20",
      },
    },
    defaultVariants: {
      variant: "default",
      tone: "neutral",
    },
  }
)

const BannerContext = React.createContext<() => void>(() => {})

// A landmark, so the bar isn't left outside one at the top of the page.
// For an urgent message that should interrupt, use Alert, which is role="alert".
function Banner({
  className,
  variant = "default",
  tone = "neutral",
  onDismiss,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof bannerVariants> & { onDismiss?: () => void }) {
  const [dismissed, setDismissed] = React.useState(false)

  if (dismissed) return null

  return (
    <BannerContext.Provider
      value={() => {
        setDismissed(true)
        onDismiss?.()
      }}
    >
      <div
        data-slot="banner"
        data-variant={variant}
        data-tone={tone}
        role="region"
        aria-label="Announcement"
        className={cn(bannerVariants({ variant, tone }), className)}
        {...props}
      />
    </BannerContext.Provider>
  )
}

function BannerClose({
  className,
  onClick,
  ...props
}: React.ComponentProps<typeof Button>) {
  const dismiss = React.useContext(BannerContext)

  return (
    <Button
      data-slot="banner-close"
      variant="ghost"
      size="icon-sm"
      aria-label="Dismiss"
      className={cn(
        "ms-auto text-current hover:bg-current/10 hover:text-current dark:hover:bg-current/10",
        className
      )}
      onClick={(event) => {
        onClick?.(event)
        if (!event.defaultPrevented) dismiss()
      }}
      {...props}
    >
      <IconPlaceholder
        lucide="XIcon"
        tabler="IconX"
        hugeicons="Cancel01Icon"
        phosphor="XIcon"
        remixicon="RiCloseLine"
        aria-hidden="true"
      />
    </Button>
  )
}

export { Banner, BannerClose, bannerVariants }

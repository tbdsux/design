import { IconPlaceholder } from "@/components/icon-placeholder"
import { Banner, BannerClose } from "@/registry/default/ui/banner"
import { Button } from "@/registry/default/ui/button"

export default function BannerVariants() {
  return (
    <div className="flex w-full flex-col gap-4">
      <Banner variant="secondary" className="rounded-lg border">
        <p>Our offices are closed on Friday for the holiday.</p>
        <BannerClose />
      </Banner>
      <Banner
        tone="destructive"
        aria-label="Service status"
        className="rounded-lg"
      >
        <IconPlaceholder
          lucide="AlertTriangleIcon"
          tabler="IconAlertTriangle"
          hugeicons="Alert02Icon"
          phosphor="WarningIcon"
          remixicon="RiAlertLine"
          aria-hidden="true"
        />
        <p>Payments are delayed. We&apos;re working on a fix.</p>
        <Button
          size="xs"
          variant="outline"
          className="ms-auto border-current/30 bg-transparent text-current hover:bg-current/10 hover:text-current"
        >
          Status page
        </Button>
      </Banner>
    </div>
  )
}

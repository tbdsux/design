import { IconPlaceholder } from "@/components/icon-placeholder"
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from "@/registry/default/ui/alert"

export default function AlertTones() {
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <Alert tone="info">
        <IconPlaceholder
          lucide="InfoIcon"
          tabler="IconInfoCircle"
          hugeicons="InformationCircleIcon"
          phosphor="InfoIcon"
          remixicon="RiInformationLine"
          aria-hidden="true"
        />
        <AlertTitle>Maintenance on Sunday</AlertTitle>
        <AlertDescription>
          The dashboard will be read-only from 02:00 to 03:00 UTC.
        </AlertDescription>
      </Alert>
      <Alert tone="success">
        <IconPlaceholder
          lucide="CircleCheckIcon"
          tabler="IconCircleCheck"
          hugeicons="CheckmarkCircle02Icon"
          phosphor="CheckCircleIcon"
          remixicon="RiCheckboxCircleLine"
          aria-hidden="true"
        />
        <AlertTitle>Domain verified</AlertTitle>
        <AlertDescription>
          Email from acme.com will now be delivered without warnings.
        </AlertDescription>
      </Alert>
      <Alert tone="warning">
        <IconPlaceholder
          lucide="TriangleAlertIcon"
          tabler="IconAlertTriangle"
          hugeicons="Alert02Icon"
          phosphor="WarningIcon"
          remixicon="RiAlertLine"
          aria-hidden="true"
        />
        <AlertTitle>Your trial ends in 3 days</AlertTitle>
        <AlertDescription>
          Add a payment method to keep your projects running.
        </AlertDescription>
      </Alert>
      <Alert tone="destructive">
        <IconPlaceholder
          lucide="AlertCircleIcon"
          tabler="IconAlertCircle"
          hugeicons="AlertCircleIcon"
          phosphor="WarningCircleIcon"
          remixicon="RiErrorWarningLine"
          aria-hidden="true"
        />
        <AlertTitle>Payment failed</AlertTitle>
        <AlertDescription>
          Your payment could not be processed. Please check your payment method
          and try again.
        </AlertDescription>
      </Alert>
    </div>
  )
}

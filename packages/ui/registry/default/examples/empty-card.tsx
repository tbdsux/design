import { IconPlaceholder } from "@/components/icon-placeholder"
import { Button } from "@/registry/default/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/default/ui/card"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/registry/default/ui/empty"

export default function EmptyCard() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Invoices</CardTitle>
        <CardDescription>Invoices you send appear here.</CardDescription>
      </CardHeader>
      <CardContent>
        <Empty className="p-0">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <IconPlaceholder
                lucide="ReceiptIcon"
                tabler="IconReceipt"
                hugeicons="Invoice01Icon"
                phosphor="ReceiptIcon"
                remixicon="RiBillLine"
                aria-hidden="true"
              />
            </EmptyMedia>
            <EmptyTitle>No invoices yet</EmptyTitle>
            <EmptyDescription>
              Create an invoice to bill a customer.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button size="sm">Create invoice</Button>
          </EmptyContent>
        </Empty>
      </CardContent>
    </Card>
  )
}

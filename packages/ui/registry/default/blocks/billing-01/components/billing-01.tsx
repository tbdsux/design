"use client"

import { IconPlaceholder } from "@/components/icon-placeholder"
import { Badge } from "@/registry/default/ui/badge"
import { Button } from "@/registry/default/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/default/ui/card"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemTitle,
} from "@/registry/default/ui/item"
import { Meter, MeterLabel, MeterValue } from "@/registry/default/ui/meter"
import { Separator } from "@/registry/default/ui/separator"

const usage = [
  { label: "API requests", value: 72_400, max: 100_000 },
  { label: "Storage", value: 8.2, max: 10, unit: "GB" },
  { label: "Seats", value: 6, max: 10 },
]

const invoices = [
  { id: "INV-0012", date: "Dec 1, 2026", amount: "$114.00", status: "Paid" },
  { id: "INV-0011", date: "Nov 1, 2026", amount: "$114.00", status: "Paid" },
  { id: "INV-0010", date: "Oct 1, 2026", amount: "$95.00", status: "Paid" },
]

const number = new Intl.NumberFormat("en-US")

// "72,400 of 100,000" reads better than a percentage, on screen and to screen readers.
const usedOf = (meter: (typeof usage)[number]) =>
  `${number.format(meter.value)} of ${number.format(meter.max)}${meter.unit ? ` ${meter.unit}` : ""}`

export function Billing01() {
  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle className="text-lg">Billing</CardTitle>
        <CardDescription>
          Pro plan · $19 per seat a month, renews on Jan 1, 2027.
        </CardDescription>
        <CardAction>
          <Button variant="outline" size="sm">
            Change plan
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-col gap-6">
        <div className="flex flex-col gap-4">
          {usage.map((meter) => (
            <Meter
              key={meter.label}
              value={meter.value}
              max={meter.max}
              getAriaValueText={() => usedOf(meter)}
            >
              <MeterLabel>{meter.label}</MeterLabel>
              <MeterValue>{() => usedOf(meter)}</MeterValue>
            </Meter>
          ))}
        </div>
        <Separator />
        <div className="flex flex-col gap-2">
          <h3 className="text-sm font-medium">Invoices</h3>
          <ItemGroup>
            {invoices.map((invoice) => (
              <Item key={invoice.id} size="sm" className="px-0">
                <ItemContent>
                  <ItemTitle>{invoice.date}</ItemTitle>
                  <ItemDescription>{invoice.id}</ItemDescription>
                </ItemContent>
                <ItemActions>
                  <Badge variant="secondary" tone="success">
                    {invoice.status}
                  </Badge>
                  <span className="w-16 text-end text-sm tabular-nums">
                    {invoice.amount}
                  </span>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`Download ${invoice.id}`}
                  >
                    <IconPlaceholder
                      lucide="DownloadIcon"
                      tabler="IconDownload"
                      hugeicons="Download01Icon"
                      phosphor="DownloadSimpleIcon"
                      remixicon="RiDownloadLine"
                      aria-hidden="true"
                    />
                  </Button>
                </ItemActions>
              </Item>
            ))}
          </ItemGroup>
        </div>
      </CardContent>
    </Card>
  )
}

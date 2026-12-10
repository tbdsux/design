"use client"

import { useState } from "react"

import { IconPlaceholder } from "@/components/icon-placeholder"
import { Badge } from "@/registry/default/ui/badge"
import { Button } from "@/registry/default/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/default/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/registry/default/ui/dropdown-menu"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/registry/default/ui/table"

const statuses = {
  open: { label: "Open", tone: "warning" },
  paid: { label: "Paid", tone: "success" },
  void: { label: "Void", tone: "neutral" },
} as const

type Status = keyof typeof statuses

const parties = [
  {
    label: "From",
    lines: [
      "Acme Studio",
      "100 Market Street",
      "San Francisco, CA 94105",
      "billing@acme.example.com",
    ],
  },
  {
    label: "Bill to",
    lines: [
      "Globex Corporation",
      "Attn: Accounts payable",
      "42 Harbor Way",
      "Seattle, WA 98101",
    ],
  },
]

// Rates are integer cents, so sums never pick up floating-point error.
const items = [
  { description: "Website redesign", quantity: 1, rate: 480000 },
  { description: "Design system components", quantity: 24, rate: 12000 },
  { description: "Hosting, December 2026", quantity: 1, rate: 4900 },
]

const TAX_RATE = 0.08

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
})
const percent = new Intl.NumberFormat("en-US", { style: "percent" })

const money = (cents: number) => currency.format(cents / 100)

const subtotal = items.reduce((sum, item) => sum + item.quantity * item.rate, 0)
const tax = Math.round(subtotal * TAX_RATE)

export function Invoice01() {
  const [status, setStatus] = useState<Status>("open")

  return (
    <Card className="w-full max-w-3xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          Invoice INV-0042
          <Badge variant="secondary" tone={statuses[status].tone}>
            {statuses[status].label}
          </Badge>
        </CardTitle>
        <CardDescription>Issued Dec 1, 2026 · Due Dec 31, 2026</CardDescription>
        <CardAction className="flex gap-2">
          <Button variant="outline" size="sm">
            <IconPlaceholder
              lucide="DownloadIcon"
              tabler="IconDownload"
              hugeicons="Download01Icon"
              phosphor="DownloadSimpleIcon"
              remixicon="RiDownloadLine"
              aria-hidden="true"
              data-icon="inline-start"
            />
            Download
          </Button>
          <Button size="sm">
            <IconPlaceholder
              lucide="SendIcon"
              tabler="IconSend"
              hugeicons="SentIcon"
              phosphor="PaperPlaneTiltIcon"
              remixicon="RiSendPlaneLine"
              aria-hidden="true"
              data-icon="inline-start"
            />
            Send
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger
              aria-label="More actions"
              render={<Button variant="outline" size="icon-sm" />}
            >
              <IconPlaceholder
                lucide="MoreHorizontalIcon"
                tabler="IconDots"
                hugeicons="MoreHorizontalCircle01Icon"
                phosphor="DotsThreeIcon"
                remixicon="RiMoreLine"
                aria-hidden="true"
              />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem
                disabled={status !== "open"}
                onClick={() => setStatus("paid")}
              >
                Mark as paid
              </DropdownMenuItem>
              <DropdownMenuItem>Duplicate</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                variant="destructive"
                disabled={status !== "open"}
                onClick={() => setStatus("void")}
              >
                Void
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-col gap-6">
        <div className="grid gap-6 sm:grid-cols-2">
          {parties.map((party) => (
            <div key={party.label} className="flex flex-col gap-1">
              <h3 className="text-muted-foreground">{party.label}</h3>
              <address className="flex flex-col not-italic">
                {party.lines.map((line) => (
                  <span key={line}>{line}</span>
                ))}
              </address>
            </div>
          ))}
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Description</TableHead>
              <TableHead className="text-end">Qty</TableHead>
              <TableHead className="text-end">Rate</TableHead>
              <TableHead className="text-end">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((item) => (
              <TableRow key={item.description}>
                <TableCell className="font-medium">
                  {item.description}
                </TableCell>
                <TableCell className="text-end tabular-nums">
                  {item.quantity}
                </TableCell>
                <TableCell className="text-end tabular-nums">
                  {money(item.rate)}
                </TableCell>
                <TableCell className="text-end tabular-nums">
                  {money(item.quantity * item.rate)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <dl className="ms-auto flex w-full max-w-xs flex-col gap-2">
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Subtotal</dt>
            <dd className="tabular-nums">{money(subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted-foreground">
              Tax ({percent.format(TAX_RATE)})
            </dt>
            <dd className="tabular-nums">{money(tax)}</dd>
          </div>
          <div className="flex justify-between border-t pt-3 text-base font-medium">
            <dt>Total</dt>
            <dd className="tabular-nums">{money(subtotal + tax)}</dd>
          </div>
        </dl>
      </CardContent>
      <CardFooter>
        <p className="text-muted-foreground">
          Thanks for your business. Please pay within 30 days by bank transfer.
        </p>
      </CardFooter>
    </Card>
  )
}

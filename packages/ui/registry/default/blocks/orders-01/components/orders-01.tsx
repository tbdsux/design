"use client"

import { useState } from "react"

import { IconPlaceholder } from "@/components/icon-placeholder"
import { Badge } from "@/registry/default/ui/badge"
import { Button } from "@/registry/default/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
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
import { Tabs, TabsList, TabsTrigger } from "@/registry/default/ui/tabs"

const statuses = {
  paid: { label: "Paid", tone: "success" },
  pending: { label: "Pending", tone: "warning" },
  refunded: { label: "Refunded", tone: "neutral" },
  failed: { label: "Failed", tone: "destructive" },
} as const

type Status = keyof typeof statuses

const orders: {
  id: string
  customer: string
  email: string
  status: Status
  amount: number
}[] = [
  {
    id: "1042",
    customer: "Olivia Martin",
    email: "olivia@example.com",
    status: "paid",
    amount: 1999,
  },
  {
    id: "1041",
    customer: "Jackson Lee",
    email: "jackson@example.com",
    status: "pending",
    amount: 39,
  },
  {
    id: "1040",
    customer: "Isabella Nguyen",
    email: "isabella@example.com",
    status: "paid",
    amount: 299,
  },
  {
    id: "1039",
    customer: "William Kim",
    email: "will@example.com",
    status: "refunded",
    amount: 99,
  },
  {
    id: "1038",
    customer: "Sofia Davis",
    email: "sofia@example.com",
    status: "failed",
    amount: 450,
  },
]

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
})

export function Orders01() {
  const [filter, setFilter] = useState<Status | "all">("all")
  const shown =
    filter === "all"
      ? orders
      : orders.filter((order) => order.status === filter)

  return (
    <Card className="w-full max-w-3xl">
      <CardHeader>
        <CardTitle className="text-lg">Recent orders</CardTitle>
        <CardDescription>Orders from your store this week.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <Tabs value={filter} onValueChange={setFilter}>
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            {Object.entries(statuses).map(([value, status]) => (
              <TabsTrigger key={value} value={value}>
                {status.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-end">Amount</TableHead>
              <TableHead className="w-0">
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {shown.map((order) => (
              <TableRow key={order.id}>
                <TableCell className="font-medium">#{order.id}</TableCell>
                <TableCell>
                  <div className="font-medium">{order.customer}</div>
                  <div className="text-muted-foreground">{order.email}</div>
                </TableCell>
                <TableCell>
                  <Badge variant="secondary" tone={statuses[order.status].tone}>
                    {statuses[order.status].label}
                  </Badge>
                </TableCell>
                <TableCell className="text-end tabular-nums">
                  {currency.format(order.amount)}
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger
                      aria-label={`Actions for order ${order.id}`}
                      render={<Button variant="ghost" size="icon-sm" />}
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
                      <DropdownMenuItem>View order</DropdownMenuItem>
                      <DropdownMenuItem>Email customer</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem variant="destructive">
                        Refund
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
            {shown.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={5}
                  className="h-24 text-center text-muted-foreground"
                >
                  No orders here.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}

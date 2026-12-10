"use client"

import { createColumnHelper, useTable } from "@tanstack/react-table"

import {
  DataTable,
  DataTablePagination,
  dataTableFeatures,
  type DataTableFeatures,
} from "@/registry/default/ui/data-table"

type Payment = {
  id: string
  amount: number
  status: "pending" | "processing" | "success" | "failed"
  email: string
}

const names = ["olivia", "liam", "emma", "noah", "ava", "elijah", "sophia"]
const statuses = ["success", "processing", "pending", "failed"] as const

const data: Payment[] = Array.from({ length: 45 }, (_, i) => ({
  id: `pay_${String(i + 1).padStart(3, "0")}`,
  amount: ((i * 137) % 900) + 50,
  status: statuses[i % statuses.length],
  email: `${names[i % names.length]}${i + 1}@example.com`,
}))

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
})

const columnHelper = createColumnHelper<DataTableFeatures, Payment>()

const columns = columnHelper.columns([
  columnHelper.accessor("status", {
    header: "Status",
    cell: ({ getValue }) => <div className="capitalize">{getValue()}</div>,
  }),
  columnHelper.accessor("email", { header: "Email" }),
  columnHelper.accessor("amount", {
    header: () => <div className="text-end">Amount</div>,
    cell: ({ getValue }) => (
      <div className="text-end font-medium">{currency.format(getValue())}</div>
    ),
  }),
])

export default function DataTablePaginationExample() {
  const table = useTable({ features: dataTableFeatures, columns, data })

  return (
    <div className="flex w-full flex-col gap-4">
      <DataTable table={table} aria-label="Payments" />
      <DataTablePagination table={table} />
    </div>
  )
}

"use client"

import * as React from "react"
import { Select as SelectPrimitive } from "@base-ui/react/select"
import {
  columnFilteringFeature,
  columnVisibilityFeature,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  filterFn_includesString,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_text,
  tableFeatures,
  type Column,
  type ReactTable,
  type RowData,
} from "@tanstack/react-table"
import { cn } from "cn"

import { IconPlaceholder } from "@/components/icon-placeholder"
import { Button } from "@/registry/default/ui/button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/registry/default/ui/dropdown-menu"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/default/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/registry/default/ui/table"

// The features every part below relies on. Add more here (pinning, faceting...)
// and they become available on every table built with it.
const dataTableFeatures = tableFeatures({
  columnFilteringFeature,
  columnVisibilityFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  filteredRowModel: createFilteredRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  sortedRowModel: createSortedRowModel(),
  filterFns: { includesString: filterFn_includesString },
  sortFns: { alphanumeric: sortFn_alphanumeric, text: sortFn_text },
})

type DataTableFeatures = typeof dataTableFeatures

function DataTable<TData extends RowData>({
  table,
  className,
  ...props
}: React.ComponentProps<"table"> & {
  table: ReactTable<DataTableFeatures, TData>
}) {
  const rows = table.getRowModel().rows

  return (
    <div data-slot="data-table" className="overflow-hidden rounded-md border">
      <Table className={className} {...props}>
        <TableHeader>
          {table.getHeaderGroups().map((headerGroup) => (
            <TableRow key={headerGroup.id}>
              {headerGroup.headers.map((header) => {
                const sorted = header.column.getIsSorted()
                return (
                  <TableHead
                    key={header.id}
                    colSpan={header.colSpan}
                    aria-sort={
                      sorted === "asc"
                        ? "ascending"
                        : sorted === "desc"
                          ? "descending"
                          : undefined
                    }
                  >
                    {header.isPlaceholder ? null : (
                      <table.FlexRender header={header} />
                    )}
                  </TableHead>
                )
              })}
            </TableRow>
          ))}
        </TableHeader>
        <TableBody>
          {rows.length ? (
            rows.map((row) => (
              <TableRow
                key={row.id}
                data-state={row.getIsSelected() ? "selected" : undefined}
              >
                {row.getVisibleCells().map((cell) => (
                  <TableCell key={cell.id}>
                    <table.FlexRender cell={cell} />
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell
                colSpan={table.getVisibleLeafColumns().length}
                className="h-24 text-center"
              >
                No results.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  )
}

function DataTableColumnHeader<TData extends RowData, TValue>({
  column,
  title,
  className,
}: {
  column: Column<DataTableFeatures, TData, TValue>
  title: string
  className?: string
}) {
  if (!column.getCanSort()) {
    return <div className={className}>{title}</div>
  }

  const sorted = column.getIsSorted()
  const icon =
    sorted === "asc" ? (
      <IconPlaceholder
        lucide="ArrowUpIcon"
        tabler="IconArrowUp"
        hugeicons="ArrowUp02Icon"
        phosphor="ArrowUpIcon"
        remixicon="RiArrowUpLine"
        aria-hidden="true"
        data-icon="inline-end"
      />
    ) : sorted === "desc" ? (
      <IconPlaceholder
        lucide="ArrowDownIcon"
        tabler="IconArrowDown"
        hugeicons="ArrowDown02Icon"
        phosphor="ArrowDownIcon"
        remixicon="RiArrowDownLine"
        aria-hidden="true"
        data-icon="inline-end"
      />
    ) : (
      <IconPlaceholder
        lucide="ChevronsUpDownIcon"
        tabler="IconSelector"
        hugeicons="UnfoldMoreIcon"
        phosphor="CaretUpDownIcon"
        remixicon="RiExpandUpDownLine"
        aria-hidden="true"
        data-icon="inline-end"
      />
    )

  return (
    <Button
      variant="ghost"
      data-slot="data-table-column-header"
      className={cn("-ms-2.5", className)}
      onClick={() => column.toggleSorting(sorted === "asc")}
    >
      {title}
      {icon}
    </Button>
  )
}

const pageSizes = [10, 20, 30, 40, 50]

function DataTablePagination<TData extends RowData>({
  table,
}: {
  table: ReactTable<DataTableFeatures, TData>
}) {
  const { pageIndex, pageSize } = table.state.pagination
  // focusableWhenDisabled keeps focus on a button that becomes disabled
  // (first/last page). It sets data-disabled instead of disabled, so style that.
  const navButton = "data-disabled:pointer-events-none data-disabled:opacity-50"

  return (
    <div
      data-slot="data-table-pagination"
      className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-2"
    >
      <div className="flex-1 text-sm text-muted-foreground">
        {table.getFilteredSelectedRowModel().rows.length} of{" "}
        {table.getFilteredRowModel().rows.length} row(s) selected.
      </div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 lg:gap-x-8">
        <Select
          value={pageSize}
          onValueChange={(value) => table.setPageSize(Number(value))}
        >
          <div className="flex items-center gap-2">
            <SelectPrimitive.Label className="text-sm font-medium">
              Rows per page
            </SelectPrimitive.Label>
            <SelectTrigger className="w-18">
              <SelectValue />
            </SelectTrigger>
          </div>
          <SelectContent side="top">
            {pageSizes.map((size) => (
              <SelectItem key={size} value={size}>
                {size}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <div aria-live="polite" className="text-sm font-medium">
          Page {pageIndex + 1} of {Math.max(table.getPageCount(), 1)}
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            className={cn("hidden lg:inline-flex", navButton)}
            aria-label="Go to first page"
            focusableWhenDisabled
            disabled={!table.getCanPreviousPage()}
            onClick={() => table.firstPage()}
          >
            <IconPlaceholder
              lucide="ChevronsLeftIcon"
              tabler="IconChevronsLeft"
              hugeicons="ArrowLeftDoubleIcon"
              phosphor="CaretDoubleLeftIcon"
              remixicon="RiArrowLeftDoubleLine"
              aria-hidden="true"
              className="rtl:rotate-180"
            />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className={navButton}
            aria-label="Go to previous page"
            focusableWhenDisabled
            disabled={!table.getCanPreviousPage()}
            onClick={() => table.previousPage()}
          >
            <IconPlaceholder
              lucide="ChevronLeftIcon"
              tabler="IconChevronLeft"
              hugeicons="ArrowLeft01Icon"
              phosphor="CaretLeftIcon"
              remixicon="RiArrowLeftSLine"
              aria-hidden="true"
              className="rtl:rotate-180"
            />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className={navButton}
            aria-label="Go to next page"
            focusableWhenDisabled
            disabled={!table.getCanNextPage()}
            onClick={() => table.nextPage()}
          >
            <IconPlaceholder
              lucide="ChevronRightIcon"
              tabler="IconChevronRight"
              hugeicons="ArrowRight01Icon"
              phosphor="CaretRightIcon"
              remixicon="RiArrowRightSLine"
              aria-hidden="true"
              className="rtl:rotate-180"
            />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className={cn("hidden lg:inline-flex", navButton)}
            aria-label="Go to last page"
            focusableWhenDisabled
            disabled={!table.getCanNextPage()}
            onClick={() => table.lastPage()}
          >
            <IconPlaceholder
              lucide="ChevronsRightIcon"
              tabler="IconChevronsRight"
              hugeicons="ArrowRightDoubleIcon"
              phosphor="CaretDoubleRightIcon"
              remixicon="RiArrowRightDoubleLine"
              aria-hidden="true"
              className="rtl:rotate-180"
            />
          </Button>
        </div>
      </div>
    </div>
  )
}

function DataTableViewOptions<TData extends RowData>({
  table,
}: {
  table: ReactTable<DataTableFeatures, TData>
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button variant="outline" className="ms-auto" />}
      >
        <IconPlaceholder
          lucide="Settings2Icon"
          tabler="IconAdjustmentsHorizontal"
          hugeicons="Settings05Icon"
          phosphor="SlidersHorizontalIcon"
          remixicon="RiEqualizerLine"
          aria-hidden="true"
          data-icon="inline-start"
        />
        View
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-40">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Toggle columns</DropdownMenuLabel>
          {table
            .getAllColumns()
            .filter((column) => column.accessorFn && column.getCanHide())
            .map((column) => (
              <DropdownMenuCheckboxItem
                key={column.id}
                className="capitalize"
                checked={column.getIsVisible()}
                onCheckedChange={(checked) => column.toggleVisibility(checked)}
              >
                {column.id}
              </DropdownMenuCheckboxItem>
            ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export {
  DataTable,
  DataTableColumnHeader,
  DataTablePagination,
  DataTableViewOptions,
  dataTableFeatures,
  type DataTableFeatures,
}

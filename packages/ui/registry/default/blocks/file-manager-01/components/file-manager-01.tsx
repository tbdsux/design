"use client"

import { useRef, useState } from "react"
import { Radio as RadioPrimitive } from "@base-ui/react/radio"
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group"

import { IconPlaceholder } from "@/components/icon-placeholder"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/registry/default/ui/breadcrumb"
import { Button } from "@/registry/default/ui/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/registry/default/ui/card"
import { Checkbox } from "@/registry/default/ui/checkbox"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/registry/default/ui/dropdown-menu"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/registry/default/ui/input-group"
import { Meter, MeterLabel, MeterValue } from "@/registry/default/ui/meter"
import {
  SegmentedControl,
  SegmentedControlItem,
} from "@/registry/default/ui/segmented-control"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/registry/default/ui/table"

const icons = {
  folder: (
    <IconPlaceholder
      lucide="FolderIcon"
      tabler="IconFolder"
      hugeicons="Folder01Icon"
      phosphor="FolderIcon"
      remixicon="RiFolderLine"
      aria-hidden="true"
    />
  ),
  document: (
    <IconPlaceholder
      lucide="FileTextIcon"
      tabler="IconFileText"
      hugeicons="File02Icon"
      phosphor="FileTextIcon"
      remixicon="RiFileTextLine"
      aria-hidden="true"
    />
  ),
  image: (
    <IconPlaceholder
      lucide="ImageIcon"
      tabler="IconPhoto"
      hugeicons="Image01Icon"
      phosphor="ImageIcon"
      remixicon="RiImageLine"
      aria-hidden="true"
    />
  ),
  archive: (
    <IconPlaceholder
      lucide="ArchiveIcon"
      tabler="IconArchive"
      hugeicons="Archive01Icon"
      phosphor="ArchiveIcon"
      remixicon="RiArchiveLine"
      aria-hidden="true"
    />
  ),
  code: (
    <IconPlaceholder
      lucide="FileCodeIcon"
      tabler="IconFileCode"
      hugeicons="FileCodeIcon"
      phosphor="FileCodeIcon"
      remixicon="RiFileCodeLine"
      aria-hidden="true"
    />
  ),
}

type FileItem = {
  id: string
  name: string
  type: keyof typeof icons
  size: string
  modified: string
}

const initialFiles: FileItem[] = [
  {
    id: "1",
    name: "Brand assets",
    type: "folder",
    size: "24 items",
    modified: "Dec 10, 2026",
  },
  {
    id: "2",
    name: "Wireframes",
    type: "folder",
    size: "8 items",
    modified: "Dec 8, 2026",
  },
  {
    id: "3",
    name: "Project brief.pdf",
    type: "document",
    size: "1.2 MB",
    modified: "Dec 9, 2026",
  },
  {
    id: "4",
    name: "Homepage hero.png",
    type: "image",
    size: "3.4 MB",
    modified: "Dec 7, 2026",
  },
  {
    id: "5",
    name: "Fonts.zip",
    type: "archive",
    size: "18.6 MB",
    modified: "Nov 30, 2026",
  },
  {
    id: "6",
    name: "tokens.json",
    type: "code",
    size: "12 KB",
    modified: "Nov 28, 2026",
  },
]

const storage = { used: 12.4, total: 20 }

const gigabytes = new Intl.NumberFormat("en-US", {
  style: "unit",
  unit: "gigabyte",
})
const storageUsed = `${gigabytes.format(storage.used)} of ${gigabytes.format(storage.total)}`

export function FileManager01() {
  const [files, setFiles] = useState(initialFiles)
  const [query, setQuery] = useState("")
  const [view, setView] = useState<"list" | "grid">("list")
  const [selected, setSelected] = useState<string[]>([])
  // The selection bar's buttons unmount with it, so its Delete and Clear move focus to search.
  const focusSearch = useRef(false)

  const shown = files.filter((file) =>
    file.name.toLowerCase().includes(query.trim().toLowerCase())
  )
  const allSelected =
    shown.length > 0 && shown.every((file) => selected.includes(file.id))

  const toggle = (id: string, checked: boolean) =>
    setSelected(
      checked ? [...selected, id] : selected.filter((item) => item !== id)
    )

  // Delete the files with your API here.
  const remove = (ids: string[]) => {
    setFiles(files.filter((file) => !ids.includes(file.id)))
    setSelected(selected.filter((id) => !ids.includes(id)))
  }

  const actions = (file: FileItem) => (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`Actions for ${file.name}`}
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
        <DropdownMenuItem>Rename</DropdownMenuItem>
        <DropdownMenuItem>Share</DropdownMenuItem>
        <DropdownMenuItem>Download</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          variant="destructive"
          onClick={() => remove([file.id])}
        >
          Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )

  return (
    <Card className="w-full max-w-3xl">
      <CardHeader>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#">My files</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="#">Projects</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Website redesign</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {/* Swaps in for the toolbar at the same height, so rows don't jump when you select one. */}
        {selected.length > 0 ? (
          <div className="flex items-center gap-2">
            <p className="me-auto font-medium tabular-nums">
              {selected.length} selected
            </p>
            <Button variant="outline">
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
            <Button
              variant="destructive"
              onClick={() => {
                focusSearch.current = true
                remove(selected)
              }}
            >
              <IconPlaceholder
                lucide="TrashIcon"
                tabler="IconTrash"
                hugeicons="Delete02Icon"
                phosphor="TrashIcon"
                remixicon="RiDeleteBinLine"
                aria-hidden="true"
                data-icon="inline-start"
              />
              Delete
            </Button>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Clear selection"
              onClick={() => {
                focusSearch.current = true
                setSelected([])
              }}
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
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-2">
            <InputGroup className="min-w-48 flex-1">
              <InputGroupAddon>
                <IconPlaceholder
                  lucide="SearchIcon"
                  tabler="IconSearch"
                  hugeicons="Search01Icon"
                  phosphor="MagnifyingGlassIcon"
                  remixicon="RiSearchLine"
                  aria-hidden="true"
                />
              </InputGroupAddon>
              <InputGroupInput
                ref={(input) => {
                  if (input && focusSearch.current) {
                    focusSearch.current = false
                    input.focus()
                  }
                }}
                type="search"
                placeholder="Search files"
                aria-label="Search files"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </InputGroup>
            <Button variant="outline">
              <IconPlaceholder
                lucide="UploadIcon"
                tabler="IconUpload"
                hugeicons="Upload01Icon"
                phosphor="UploadSimpleIcon"
                remixicon="RiUploadLine"
                aria-hidden="true"
                data-icon="inline-start"
              />
              Upload
            </Button>
            <Button variant="outline">
              <IconPlaceholder
                lucide="FolderPlusIcon"
                tabler="IconFolderPlus"
                hugeicons="FolderAddIcon"
                phosphor="FolderPlusIcon"
                remixicon="RiFolderAddLine"
                aria-hidden="true"
                data-icon="inline-start"
              />
              New folder
            </Button>
            <SegmentedControl
              size="sm"
              aria-label="View"
              render={
                <RadioGroupPrimitive value={view} onValueChange={setView} />
              }
            >
              <SegmentedControlItem
                aria-label="List"
                render={<RadioPrimitive.Root value="list" />}
              >
                <IconPlaceholder
                  lucide="ListIcon"
                  tabler="IconList"
                  hugeicons="ListViewIcon"
                  phosphor="ListIcon"
                  remixicon="RiListUnordered"
                  aria-hidden="true"
                />
              </SegmentedControlItem>
              <SegmentedControlItem
                aria-label="Grid"
                render={<RadioPrimitive.Root value="grid" />}
              >
                <IconPlaceholder
                  lucide="LayoutGridIcon"
                  tabler="IconLayoutGrid"
                  hugeicons="GridViewIcon"
                  phosphor="SquaresFourIcon"
                  remixicon="RiLayoutGridLine"
                  aria-hidden="true"
                />
              </SegmentedControlItem>
            </SegmentedControl>
          </div>
        )}
        {shown.length === 0 ? (
          <p className="py-10 text-center text-muted-foreground">
            No files match your search.
          </p>
        ) : view === "list" ? (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-0">
                  <Checkbox
                    aria-label="Select all files"
                    checked={allSelected}
                    indeterminate={selected.length > 0 && !allSelected}
                    onCheckedChange={(checked) =>
                      setSelected(checked ? shown.map((file) => file.id) : [])
                    }
                  />
                </TableHead>
                <TableHead>Name</TableHead>
                <TableHead className="text-end">Size</TableHead>
                <TableHead>Modified</TableHead>
                <TableHead className="w-0">
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {shown.map((file) => (
                <TableRow
                  key={file.id}
                  data-state={
                    selected.includes(file.id) ? "selected" : undefined
                  }
                >
                  <TableCell>
                    <Checkbox
                      aria-label={`Select ${file.name}`}
                      checked={selected.includes(file.id)}
                      onCheckedChange={(checked) => toggle(file.id, checked)}
                    />
                  </TableCell>
                  <TableCell>
                    <span className="flex items-center gap-2 font-medium [&_svg]:size-4 [&_svg]:text-muted-foreground">
                      {icons[file.type]}
                      {file.name}
                    </span>
                  </TableCell>
                  <TableCell className="text-end text-muted-foreground tabular-nums">
                    {file.size}
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {file.modified}
                  </TableCell>
                  <TableCell>{actions(file)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : (
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {shown.map((file) => (
              <li
                key={file.id}
                className="flex flex-col gap-3 rounded-lg border p-3 has-data-checked:border-primary/30 has-data-checked:bg-primary/5"
              >
                <div className="flex items-center justify-between">
                  <Checkbox
                    aria-label={`Select ${file.name}`}
                    checked={selected.includes(file.id)}
                    onCheckedChange={(checked) => toggle(file.id, checked)}
                  />
                  {actions(file)}
                </div>
                <div className="flex h-16 items-center justify-center rounded-md bg-muted text-muted-foreground [&_svg]:size-8">
                  {icons[file.type]}
                </div>
                <div className="min-w-0">
                  <p className="truncate font-medium">{file.name}</p>
                  <p className="text-muted-foreground">
                    {file.size} · {file.modified}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
      <CardFooter>
        <Meter
          value={storage.used}
          max={storage.total}
          getAriaValueText={() => storageUsed}
          className="w-full"
        >
          <MeterLabel>Storage</MeterLabel>
          <MeterValue>{() => storageUsed}</MeterValue>
        </Meter>
      </CardFooter>
    </Card>
  )
}

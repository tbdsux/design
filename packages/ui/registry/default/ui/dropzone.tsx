"use client"

import * as React from "react"
import { cn } from "cn"

// Same rules as the accept attribute: ".pdf", "image/png" or "image/*".
// The file picker applies them itself; dropped files are checked here.
function matchesAccept(file: File, accept: string | undefined) {
  if (!accept) return true
  const name = file.name.toLowerCase()
  const type = file.type.toLowerCase()
  return accept.split(",").some((rule) => {
    const r = rule.trim().toLowerCase()
    if (!r) return false
    if (r.startsWith(".")) return name.endsWith(r)
    if (r.endsWith("/*")) return type.startsWith(r.slice(0, -1))
    return type === r
  })
}

function Dropzone({
  className,
  children,
  accept,
  multiple,
  disabled,
  onFiles,
  onDragOver,
  onDragLeave,
  ...props
}: Omit<React.ComponentProps<"label">, "onDrop"> &
  Pick<React.ComponentProps<"input">, "accept" | "multiple" | "disabled"> & {
    /** Called with the files that match accept, and the ones that don't. */
    onFiles?: (files: File[], rejected: File[]) => void
  }) {
  const [dragging, setDragging] = React.useState(false)

  function handle(list: FileList | null) {
    let files = Array.from(list ?? [])
    // A drop of text or a link carries no files.
    if (!files.length) return
    if (!multiple) files = files.slice(0, 1)
    onFiles?.(
      files.filter((file) => matchesAccept(file, accept)),
      files.filter((file) => !matchesAccept(file, accept))
    )
  }

  return (
    <label
      data-slot="dropzone"
      data-dragging={dragging || undefined}
      data-disabled={disabled || undefined}
      className={cn(
        "flex w-full cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-input px-6 py-8 text-center text-sm transition-colors hover:bg-muted/50 has-focus-visible:border-ring has-focus-visible:ring-3 has-focus-visible:ring-ring/50 data-disabled:cursor-not-allowed data-disabled:opacity-50 data-disabled:hover:bg-transparent data-dragging:border-primary data-dragging:bg-primary/5",
        className
      )}
      {...props}
      onDragOver={(event) => {
        onDragOver?.(event)
        if (disabled) return
        event.preventDefault()
        setDragging(true)
      }}
      onDragLeave={(event) => {
        onDragLeave?.(event)
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setDragging(false)
        }
      }}
      onDrop={(event) => {
        if (disabled) return
        event.preventDefault()
        setDragging(false)
        handle(event.dataTransfer.files)
      }}
    >
      <input
        type="file"
        accept={accept}
        multiple={multiple}
        disabled={disabled}
        className="sr-only"
        onChange={(event) => {
          handle(event.target.files)
          // Lets the same file be picked again after it is removed.
          event.target.value = ""
        }}
      />
      {children}
    </label>
  )
}

function DropzoneIcon({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="dropzone-icon"
      className={cn(
        "mb-2 flex size-10 items-center justify-center rounded-full bg-muted text-muted-foreground [&_svg:not([class*='size-'])]:size-5",
        className
      )}
      {...props}
    />
  )
}

function DropzoneTitle({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="dropzone-title"
      className={cn("font-medium", className)}
      {...props}
    />
  )
}

function DropzoneDescription({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="dropzone-description"
      className={cn("text-muted-foreground", className)}
      {...props}
    />
  )
}

export { Dropzone, DropzoneIcon, DropzoneTitle, DropzoneDescription }

"use client"

import { useEffect, useRef, useState } from "react"

import { IconPlaceholder } from "@/components/icon-placeholder"
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
} from "@/registry/default/ui/attachment"
import { Button } from "@/registry/default/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/default/ui/card"
import {
  Dropzone,
  DropzoneDescription,
  DropzoneIcon,
  DropzoneTitle,
} from "@/registry/default/ui/dropzone"
import { Progress } from "@/registry/default/ui/progress"

type Upload = { id: string; file: File; progress: number }

const MAX_SIZE = 10 * 1024 * 1024

const formatSize = (bytes: number) =>
  bytes < 1024 * 1024
    ? `${Math.max(1, Math.round(bytes / 1024))} KB`
    : `${(bytes / 1024 / 1024).toFixed(1)} MB`

export function Upload01() {
  const [uploads, setUploads] = useState<Upload[]>([])
  const [error, setError] = useState("")
  const timer = useRef<ReturnType<typeof setInterval>>(undefined)

  useEffect(() => () => clearInterval(timer.current), [])

  // Fakes progress. Replace with your upload, e.g. an XMLHttpRequest's progress events.
  function start(files: File[]) {
    const tooBig = files.filter((file) => file.size > MAX_SIZE)
    setError(
      tooBig.length
        ? `${tooBig.map((file) => file.name).join(", ")} ${tooBig.length === 1 ? "is" : "are"} over 10 MB.`
        : ""
    )
    const added = files
      .filter((file) => file.size <= MAX_SIZE)
      .map((file) => ({ id: crypto.randomUUID(), file, progress: 0 }))
    setUploads((current) => [...current, ...added])

    clearInterval(timer.current)
    timer.current = setInterval(() => {
      setUploads((current) => {
        if (current.every((upload) => upload.progress === 100)) {
          clearInterval(timer.current)
          return current
        }
        return current.map((upload) => ({
          ...upload,
          progress: Math.min(100, upload.progress + 10),
        }))
      })
    }, 200)
  }

  const uploading = uploads.some((upload) => upload.progress < 100)

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="text-lg">Upload files</CardTitle>
        <CardDescription>Attach documents to this project.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <Dropzone
          multiple
          aria-describedby="upload-01-error"
          onFiles={(accepted) => start(accepted)}
        >
          <DropzoneIcon>
            <IconPlaceholder
              lucide="UploadIcon"
              tabler="IconUpload"
              hugeicons="Upload01Icon"
              phosphor="UploadSimpleIcon"
              remixicon="RiUploadLine"
              aria-hidden="true"
            />
          </DropzoneIcon>
          <DropzoneTitle>Drop files here, or click to browse</DropzoneTitle>
          <DropzoneDescription>Up to 10 MB each</DropzoneDescription>
        </Dropzone>
        {error && (
          <p
            id="upload-01-error"
            role="alert"
            className="text-sm text-destructive"
          >
            {error}
          </p>
        )}
        {uploads.length > 0 && (
          <AttachmentGroup className="flex-col">
            {uploads.map((upload) => (
              <Attachment
                key={upload.id}
                state={upload.progress < 100 ? "uploading" : "idle"}
                className="w-full"
              >
                <AttachmentMedia>
                  <IconPlaceholder
                    lucide="FileIcon"
                    tabler="IconFile"
                    hugeicons="File01Icon"
                    phosphor="FileIcon"
                    remixicon="RiFileLine"
                    aria-hidden="true"
                  />
                </AttachmentMedia>
                <AttachmentContent>
                  <AttachmentTitle>{upload.file.name}</AttachmentTitle>
                  {upload.progress < 100 ? (
                    <Progress
                      value={upload.progress}
                      aria-label={`Uploading ${upload.file.name}`}
                      className="mt-1"
                    />
                  ) : (
                    <AttachmentDescription>
                      {formatSize(upload.file.size)}
                    </AttachmentDescription>
                  )}
                </AttachmentContent>
                <AttachmentActions>
                  <AttachmentAction
                    aria-label={`Remove ${upload.file.name}`}
                    onClick={() =>
                      setUploads(
                        uploads.filter((item) => item.id !== upload.id)
                      )
                    }
                  >
                    <IconPlaceholder
                      lucide="XIcon"
                      tabler="IconX"
                      hugeicons="Cancel01Icon"
                      phosphor="XIcon"
                      remixicon="RiCloseLine"
                      aria-hidden="true"
                    />
                  </AttachmentAction>
                </AttachmentActions>
              </Attachment>
            ))}
          </AttachmentGroup>
        )}
      </CardContent>
      <CardFooter className="justify-end gap-2">
        <Button variant="outline" onClick={() => setUploads([])}>
          Cancel
        </Button>
        <Button disabled={uploads.length === 0 || uploading}>Done</Button>
      </CardFooter>
    </Card>
  )
}

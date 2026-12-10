"use client"

import * as React from "react"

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
import {
  Dropzone,
  DropzoneDescription,
  DropzoneIcon,
  DropzoneTitle,
} from "@/registry/default/ui/dropzone"

export default function DropzoneAttachments() {
  const [files, setFiles] = React.useState<File[]>([])
  const [rejected, setRejected] = React.useState<File[]>([])

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Dropzone
        accept="image/*"
        multiple
        aria-describedby="dropzone-attachments-error"
        onFiles={(accepted, notAccepted) => {
          setFiles([...files, ...accepted])
          setRejected(notAccepted)
        }}
      >
        <DropzoneIcon>
          <IconPlaceholder
            lucide="ImageIcon"
            tabler="IconPhoto"
            hugeicons="Image01Icon"
            phosphor="ImageIcon"
            remixicon="RiImageLine"
            aria-hidden="true"
          />
        </DropzoneIcon>
        <DropzoneTitle>Add photos</DropzoneTitle>
        <DropzoneDescription>PNG, JPEG or WebP</DropzoneDescription>
      </Dropzone>
      {rejected.length > 0 && (
        <p
          id="dropzone-attachments-error"
          role="alert"
          className="text-sm text-destructive"
        >
          {rejected.map((file) => file.name).join(", ")}{" "}
          {rejected.length === 1 ? "isn't an image" : "aren't images"}.
        </p>
      )}
      {files.length > 0 && (
        <AttachmentGroup className="flex-col">
          {files.map((file, index) => (
            <Attachment key={`${file.name}-${index}`} className="w-full">
              <AttachmentMedia>
                <IconPlaceholder
                  lucide="ImageIcon"
                  tabler="IconPhoto"
                  hugeicons="Image01Icon"
                  phosphor="ImageIcon"
                  remixicon="RiImageLine"
                  aria-hidden="true"
                />
              </AttachmentMedia>
              <AttachmentContent>
                <AttachmentTitle>{file.name}</AttachmentTitle>
                <AttachmentDescription>
                  {Math.max(1, Math.round(file.size / 1024))} KB
                </AttachmentDescription>
              </AttachmentContent>
              <AttachmentActions>
                <AttachmentAction
                  aria-label={`Remove ${file.name}`}
                  onClick={() => setFiles(files.filter((_, i) => i !== index))}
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
    </div>
  )
}

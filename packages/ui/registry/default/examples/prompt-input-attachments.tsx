"use client"

import * as React from "react"

import { IconPlaceholder } from "@/components/icon-placeholder"
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentGroup,
  AttachmentMedia,
  AttachmentTitle,
} from "@/registry/default/ui/attachment"
import {
  InputGroupAddon,
  InputGroupButton,
} from "@/registry/default/ui/input-group"
import {
  PromptInput,
  PromptInputSubmit,
  PromptInputTextarea,
} from "@/registry/default/ui/prompt-input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/default/ui/select"

const models = [
  { label: "Fast", value: "fast" },
  { label: "Balanced", value: "balanced" },
  { label: "Thorough", value: "thorough" },
]

export default function PromptInputAttachments() {
  const [files, setFiles] = React.useState<File[]>([])
  const fileInput = React.useRef<HTMLInputElement>(null)

  return (
    <PromptInput
      onSubmit={(event) => {
        event.preventDefault()
        setFiles([])
        event.currentTarget.reset()
      }}
      className="w-full max-w-md"
    >
      {files.length > 0 && (
        <InputGroupAddon align="block-start">
          <AttachmentGroup>
            {files.map((file, index) => (
              <Attachment key={`${file.name}-${index}`} size="xs">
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
                  <AttachmentTitle>{file.name}</AttachmentTitle>
                </AttachmentContent>
                <AttachmentActions>
                  <AttachmentAction
                    aria-label={`Remove ${file.name}`}
                    onClick={() =>
                      setFiles(files.filter((_, i) => i !== index))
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
        </InputGroupAddon>
      )}
      <PromptInputTextarea
        placeholder="Ask about your files"
        aria-label="Message"
      />
      <InputGroupAddon align="block-end">
        <input
          ref={fileInput}
          type="file"
          multiple
          hidden
          onChange={(event) => {
            setFiles([...files, ...Array.from(event.target.files ?? [])])
            event.target.value = ""
          }}
        />
        <InputGroupButton
          variant="outline"
          size="icon-sm"
          className="rounded-full"
          aria-label="Attach files"
          onClick={() => fileInput.current?.click()}
        >
          <IconPlaceholder
            lucide="PaperclipIcon"
            tabler="IconPaperclip"
            hugeicons="Attachment01Icon"
            phosphor="PaperclipIcon"
            remixicon="RiAttachment2"
            aria-hidden="true"
          />
        </InputGroupButton>
        <Select items={models} defaultValue="balanced" name="model">
          <SelectTrigger size="sm" aria-label="Model" className="border-none">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {models.map((model) => (
              <SelectItem key={model.value} value={model.value}>
                {model.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <PromptInputSubmit />
      </InputGroupAddon>
    </PromptInput>
  )
}

import Image from "next/image"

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

type Item = {
  name: string
  meta: string
  icon?: React.ReactNode
  src?: string
}

const items: Item[] = [
  {
    name: "briefing-notes.pdf",
    meta: "PDF · 1.4 MB",
    icon: (
      <IconPlaceholder
        lucide="FileTextIcon"
        tabler="IconFileText"
        hugeicons="File02Icon"
        phosphor="FileTextIcon"
        remixicon="RiFileTextLine"
        aria-hidden="true"
      />
    ),
  },
  {
    name: "workspace.png",
    meta: "PNG · 820 KB",
    src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&auto=format&fit=crop&q=80",
  },
  {
    name: "customers.csv",
    meta: "CSV · 18 KB",
    icon: (
      <IconPlaceholder
        lucide="TableIcon"
        tabler="IconTable"
        hugeicons="TableIcon"
        phosphor="TableIcon"
        remixicon="RiTableLine"
        aria-hidden="true"
      />
    ),
  },
  {
    name: "renderer.tsx",
    meta: "TSX · 12 KB",
    icon: (
      <IconPlaceholder
        lucide="FileCodeIcon"
        tabler="IconFileCode"
        hugeicons="FileCodeIcon"
        phosphor="FileCodeIcon"
        remixicon="RiFileCodeLine"
        aria-hidden="true"
      />
    ),
  },
]

export default function AttachmentGroupDemo() {
  return (
    <div className="mx-auto w-full max-w-sm py-12">
      <AttachmentGroup className="w-full">
        {items.map((item) => {
          return (
            <Attachment key={item.name} className="w-64">
              {item.src ? (
                <AttachmentMedia variant="image">
                  <Image
                    src={item.src}
                    alt={item.name}
                    width={80}
                    height={80}
                    unoptimized
                  />
                </AttachmentMedia>
              ) : item.icon ? (
                <AttachmentMedia>{item.icon}</AttachmentMedia>
              ) : null}
              <AttachmentContent>
                <AttachmentTitle>{item.name}</AttachmentTitle>
                <AttachmentDescription>{item.meta}</AttachmentDescription>
              </AttachmentContent>
              <AttachmentActions>
                <AttachmentAction aria-label={`Remove ${item.name}`}>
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
          )
        })}
      </AttachmentGroup>
    </div>
  )
}

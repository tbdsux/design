import type { Metadata } from "next"
import Link from "next/link"

import { EditorPlayground } from "@/components/editor-playground"
import { buttonVariants } from "@/registry/default/ui/button"

const title = "Editor"
const description =
  "A rich text editor built on Tiptap. Choose its toolbars and features, then copy the code."

export const metadata: Metadata = { title, description }

export default function Page() {
  return (
    <main className="mx-auto max-w-7xl">
      <EditorPlayground>
        <div className="flex flex-col gap-2">
          <div className="flex items-start justify-between gap-4">
            <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
            <Link
              href="/docs/components/editor"
              className={buttonVariants({
                variant: "outline",
                className: "mt-1",
              })}
            >
              Docs
            </Link>
          </div>
          <p className="max-w-2xl text-muted-foreground">{description}</p>
        </div>
      </EditorPlayground>
    </main>
  )
}

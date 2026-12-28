import { EditorPlayground } from "@/components/editor-playground"
import { buttonVariants } from "@/registry/default/ui/button"

export function EditorPage() {
  return (
    <div className="not-prose -mx-4 -my-10 sm:-mx-6">
      <EditorPlayground>
        <div className="flex flex-col gap-2">
          <div className="flex items-start justify-between gap-4">
            <h1 className="text-3xl font-semibold tracking-tight">Editor</h1>
            <a
              href="/docs/components/editor"
              className={buttonVariants({ variant: "outline", className: "mt-1" })}
            >
              Docs
            </a>
          </div>
          <p className="max-w-2xl text-muted-foreground">
            A rich text editor built on Tiptap. Choose its toolbars and
            features, then copy the code.
          </p>
        </div>
      </EditorPlayground>
    </div>
  )
}

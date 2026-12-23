import * as React from "react"
import { cn } from "cn"

import { contentClassName } from "@/registry/editor/lib/editor-content"
import { sanitizeEditorHtml } from "@/registry/editor/lib/sanitize-editor-html"

/** Shows HTML saved from Editor with the same styles, on the server too. */
function EditorViewer({
  className,
  content,
  ...props
}: Omit<React.ComponentProps<"div">, "children" | "content"> & {
  content: string
}) {
  return (
    <div
      data-slot="editor-viewer"
      className={cn(contentClassName, className)}
      {...props}
    >
      <div
        className="tiptap"
        dangerouslySetInnerHTML={{ __html: sanitizeEditorHtml(content) }}
      />
    </div>
  )
}

export { EditorViewer }

import { cn } from "cn"

// Styles the document, in EditorContent and EditorViewer. Tiptap sets the classes and attributes matched here,
// such as is-empty on the empty line the placeholder shows on.
export const contentClassName = cn(
  "text-sm leading-6",
  "[&_.tiptap>*:first-child]:mt-0 [&_.tiptap>*:last-child]:mb-0 [&_p]:my-2",
  "[&_h1]:mt-6 [&_h1]:mb-2 [&_h1]:text-2xl [&_h1]:font-semibold [&_h1]:tracking-tight",
  "[&_h2]:mt-5 [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:tracking-tight",
  "[&_h3]:mt-4 [&_h3]:mb-2 [&_h3]:text-base [&_h3]:font-semibold",
  "[&_li]:my-0.5 [&_li_p]:my-0 [&_ol]:my-2 [&_ol]:list-decimal [&_ol]:ps-6 [&_ul]:my-2 [&_ul]:list-disc [&_ul]:ps-6",
  "**:data-[type=taskList]:list-none **:data-[type=taskList]:ps-0.5 [&_[data-type=taskList]>li]:flex [&_[data-type=taskList]>li]:gap-2 [&_[data-type=taskList]>li>div]:flex-1 [&_[data-type=taskList]>li>label]:flex [&_[data-type=taskList]>li>label]:h-6 [&_[data-type=taskList]>li>label]:items-center [&_input[type=checkbox]]:size-4 [&_input[type=checkbox]]:accent-primary [&_li[data-checked=true]>div]:text-muted-foreground [&_li[data-checked=true]>div]:line-through",
  "[&_blockquote]:my-3 [&_blockquote]:border-s-2 [&_blockquote]:ps-4 [&_blockquote]:text-muted-foreground",
  "[&_pre]:my-3 [&_pre]:overflow-x-auto [&_pre]:rounded-lg [&_pre]:bg-muted [&_pre]:px-4 [&_pre]:py-3 [&_pre]:font-mono [&_pre]:text-[0.8125rem]",
  "[&_hr]:my-5 [&_hr.ProseMirror-selectednode]:border-ring",
  "[&_img]:my-3 [&_img]:max-w-full [&_img]:rounded-lg [&_img.ProseMirror-selectednode]:ring-2 [&_img.ProseMirror-selectednode]:ring-ring",
  "[&_a]:font-medium [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4",
  "[&_:not(pre)>code]:rounded-sm [&_:not(pre)>code]:bg-muted [&_:not(pre)>code]:px-1 [&_:not(pre)>code]:py-0.5 [&_:not(pre)>code]:font-mono [&_:not(pre)>code]:text-[0.875em]",
  "[&_mark]:rounded-sm [&_mark]:bg-warning/25 [&_mark]:px-0.5 [&_mark]:text-inherit",
  "[&_.tableWrapper]:my-3 [&_.tableWrapper]:overflow-x-auto [&_table]:w-full [&_table]:table-fixed [&_table]:border-collapse",
  "[&_:is(td,th)]:relative [&_:is(td,th)]:border [&_:is(td,th)]:px-3 [&_:is(td,th)]:py-1.5 [&_:is(td,th)]:text-start [&_:is(td,th)]:align-top [&_:is(td,th)>p]:my-0 [&_th]:bg-muted [&_th]:font-medium",
  "[&_.selectedCell]:after:pointer-events-none [&_.selectedCell]:after:absolute [&_.selectedCell]:after:inset-0 [&_.selectedCell]:after:bg-primary/10",
  "[&_.column-resize-handle]:-inset-e-0.5 [&_.column-resize-handle]:pointer-events-none [&_.column-resize-handle]:absolute [&_.column-resize-handle]:inset-y-0 [&_.column-resize-handle]:w-1 [&_.column-resize-handle]:bg-primary [&_.resize-cursor]:cursor-col-resize",
  "[&_.is-empty]:before:pointer-events-none [&_.is-empty]:before:float-start [&_.is-empty]:before:h-0 [&_.is-empty]:before:text-muted-foreground [&_.is-empty]:before:content-[attr(data-placeholder)]"
)

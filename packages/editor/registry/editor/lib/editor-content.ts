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
  "[&_.ProseMirror-selectednode_img]:ring-2 [&_.ProseMirror-selectednode_img]:ring-ring [&_img]:my-3 [&_img]:max-w-full [&_img]:rounded-lg [&_img.ProseMirror-selectednode]:ring-2 [&_img.ProseMirror-selectednode]:ring-ring",
  "[&_img[data-align=center]]:mx-auto [&_img[data-align=left]]:mr-auto [&_img[data-align=right]]:ml-auto",
  // In the editor, Tiptap wraps an image to resize it: a full-width container, a wrapper its size, and handles.
  "**:data-resize-container:my-3 [&_[data-resize-wrapper]_img]:my-0 [&_[data-resize-wrapper]_img]:h-auto! [&_[data-resize-wrapper]:has([data-align=center])]:mx-auto [&_[data-resize-wrapper]:has([data-align=left])]:mr-auto [&_[data-resize-wrapper]:has([data-align=right])]:ml-auto",
  // Tiptap doesn't end a resize when a finger lifts, so touch screens get no handles.
  "**:data-resize-handle:m-1 **:data-resize-handle:size-3 **:data-resize-handle:cursor-nwse-resize **:data-resize-handle:rounded-full **:data-resize-handle:border-2 **:data-resize-handle:border-background **:data-resize-handle:bg-primary **:data-resize-handle:opacity-0 pointer-coarse:**:data-resize-handle:hidden [&_:is([data-resize-handle=top-right],[data-resize-handle=bottom-left])]:cursor-nesw-resize [&_:is([data-resize-wrapper]:hover,.ProseMirror-selectednode,[data-resize-state=true])_[data-resize-handle]]:opacity-100",
  "**:data-[type=gallery]:my-3 **:data-[type=gallery]:grid **:data-[type=gallery]:grid-cols-3 **:data-[type=gallery]:gap-2 [&_[data-type=gallery][data-columns='2']]:grid-cols-2 [&_[data-type=gallery][data-columns='4']]:grid-cols-4",
  "[&_[data-type=gallery]_[data-resize-container]]:my-0 [&_[data-type=gallery]_[data-resize-handle]]:hidden [&_[data-type=gallery]_[data-resize-wrapper]]:w-full [&_[data-type=gallery]_img]:my-0 [&_[data-type=gallery]_img]:aspect-square [&_[data-type=gallery]_img]:h-auto [&_[data-type=gallery]_img]:w-full! [&_[data-type=gallery]_img]:object-cover",
  "[&_a]:font-medium [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4",
  "[&_:not(pre)>code]:rounded-sm [&_:not(pre)>code]:bg-muted [&_:not(pre)>code]:px-1 [&_:not(pre)>code]:py-0.5 [&_:not(pre)>code]:font-mono [&_:not(pre)>code]:text-[0.875em]",
  "[&_mark]:rounded-sm [&_mark]:bg-warning/25 [&_mark]:px-0.5 [&_mark]:text-inherit",
  "**:data-[color=blue]:text-blue-600 **:data-[color=gray]:text-gray-600 **:data-[color=green]:text-green-700 **:data-[color=orange]:text-orange-700 **:data-[color=pink]:text-pink-600 **:data-[color=purple]:text-purple-600 **:data-[color=red]:text-red-600 **:data-[color=yellow]:text-yellow-700",
  "dark:**:data-[color=blue]:text-blue-400 dark:**:data-[color=gray]:text-gray-400 dark:**:data-[color=green]:text-green-400 dark:**:data-[color=orange]:text-orange-400 dark:**:data-[color=pink]:text-pink-400 dark:**:data-[color=purple]:text-purple-400 dark:**:data-[color=red]:text-red-400 dark:**:data-[color=yellow]:text-yellow-400",
  "[&_.tableWrapper]:my-3 [&_.tableWrapper]:overflow-x-auto [&_table]:w-full [&_table]:table-fixed [&_table]:border-collapse",
  "[&_:is(td,th)]:relative [&_:is(td,th)]:border [&_:is(td,th)]:px-3 [&_:is(td,th)]:py-1.5 [&_:is(td,th)]:text-start [&_:is(td,th)]:align-top [&_:is(td,th)>p]:my-0 [&_th]:bg-muted [&_th]:font-medium",
  "[&_.selectedCell]:after:pointer-events-none [&_.selectedCell]:after:absolute [&_.selectedCell]:after:inset-0 [&_.selectedCell]:after:bg-primary/10",
  "[&_.column-resize-handle]:-inset-e-0.5 [&_.column-resize-handle]:pointer-events-none [&_.column-resize-handle]:absolute [&_.column-resize-handle]:inset-y-0 [&_.column-resize-handle]:w-1 [&_.column-resize-handle]:bg-primary [&_.resize-cursor]:cursor-col-resize",
  "[&_.is-empty]:before:pointer-events-none [&_.is-empty]:before:float-start [&_.is-empty]:before:h-0 [&_.is-empty]:before:text-muted-foreground [&_.is-empty]:before:content-[attr(data-placeholder)]"
)

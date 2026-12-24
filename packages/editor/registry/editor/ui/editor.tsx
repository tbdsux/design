"use client"

import * as React from "react"
import { FileHandler } from "@tiptap/extension-file-handler"
import { Highlight, type HighlightOptions } from "@tiptap/extension-highlight"
import { Image, type ImageOptions } from "@tiptap/extension-image"
import {
  TaskItem,
  TaskList,
  type TaskItemOptions,
} from "@tiptap/extension-list"
import { TableKit, type TableKitOptions } from "@tiptap/extension-table"
import { TextAlign, type TextAlignOptions } from "@tiptap/extension-text-align"
import {
  CharacterCount,
  Placeholder,
  type CharacterCountOptions,
  type PlaceholderOptions,
} from "@tiptap/extensions"
import { Markdown, type MarkdownExtensionOptions } from "@tiptap/markdown"
import {
  NodeSelection,
  Plugin,
  PluginKey,
  type EditorState,
} from "@tiptap/pm/state"
import { Decoration, DecorationSet, type EditorView } from "@tiptap/pm/view"
import {
  EditorContext,
  Extension,
  EditorContent as TiptapEditorContent,
  getHTMLFromFragment,
  isNodeEmpty,
  useCurrentEditor,
  useEditor,
  useEditorState,
  type ChainedCommands,
  type Editor as TiptapEditor,
  type UseEditorOptions,
} from "@tiptap/react"
import {
  BubbleMenu,
  FloatingMenu,
  type BubbleMenuProps,
  type FloatingMenuProps,
} from "@tiptap/react/menus"
import { StarterKit, type StarterKitOptions } from "@tiptap/starter-kit"
import { Suggestion, type SuggestionProps } from "@tiptap/suggestion"
import { cn } from "cn"
import { createPortal } from "react-dom"

import { IconPlaceholder } from "@/components/icon-placeholder"
import { Button } from "@/registry/default/ui/button"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/registry/default/ui/dropdown-menu"
import { Input } from "@/registry/default/ui/input"
import { Kbd } from "@/registry/default/ui/kbd"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/registry/default/ui/popover"
import { Toolbar, ToolbarButton } from "@/registry/default/ui/toolbar"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/registry/default/ui/tooltip"
import { contentClassName } from "@/registry/editor/lib/editor-content"

type EditorKitOptions = {
  /** StarterKit's options. Turn one of its parts off with false, such as `codeBlock: false`. */
  starterKit: Partial<StarterKitOptions>
  highlight: Partial<HighlightOptions> | false
  image: Partial<ImageOptions> | false
  taskList: Partial<TaskItemOptions> | false
  table: Partial<TableKitOptions> | false
  textAlign: Partial<TextAlignOptions> | false
  /** The placeholder's text, or its options. */
  placeholder: string | Partial<PlaceholderOptions> | false
  characterCount: Partial<CharacterCountOptions> | false
  /** Pastes Markdown as formatting, and lets Editor read and write Markdown with `format="markdown"`. */
  markdown: Partial<MarkdownExtensionOptions> | false
  /** Uploads a pasted, dropped or picked image and resolves to its URL. Without it, images are added by URL. */
  upload?: (file: File) => Promise<string>
}

// Block or inline Markdown, such as "# ", "- ", "**", "`code`" or "[text](url)".
const markdownSyntax =
  /^(#{1,6} |[-*+] |\d+\. |> |```|\|.*\|)|\*\*|__|~~|`[^`\n]+`|\[[^\]\n]+\]\([^)\n]+\)/m

// Pastes plain text that uses Markdown as formatting. Code blocks keep it as typed.
const MarkdownPaste = Extension.create({
  name: "markdownPaste",

  addProseMirrorPlugins() {
    const { editor } = this
    return [
      new Plugin({
        key: new PluginKey("markdownPaste"),
        props: {
          handlePaste(view, event) {
            const data = event.clipboardData
            const text = data?.getData("text/plain")
            // VS Code also copies HTML, which pastes a Markdown file as plain lines.
            const fromMarkdownFile = /"mode":"markdown"/.test(
              data?.getData("vscode-editor-data") ?? ""
            )
            if (
              !text ||
              (!fromMarkdownFile && data?.getData("text/html")) ||
              view.state.selection.$from.parent.type.spec.code ||
              !markdownSyntax.test(text)
            )
              return false
            return editor.commands.insertContent(text, {
              contentType: "markdown",
            })
          },
        },
      }),
    ]
  },
})

// Image types an upload takes. SVG is left out, as it can carry scripts.
const imageTypes = [
  "image/png",
  "image/jpeg",
  "image/gif",
  "image/webp",
  "image/avif",
]

const uploadOf = (editor: TiptapEditor | null) =>
  editor?.extensionManager.extensions.find(
    (extension) => extension.name === "editorKit"
  )?.options.upload as EditorKitOptions["upload"]

// What each upload's local URL turned into: undefined while it runs, then the
// uploaded URL, or null if it failed.
type Uploads = Map<string, string | null | undefined>

const uploadsKey = new PluginKey<Uploads>("editorUploads")

// The images that still show an upload's local URL.
function localImages(state: EditorState) {
  const uploads = uploadsKey.getState(state)
  const found: { pos: number; end: number; url?: string | null }[] = []
  if (!uploads?.size) return found
  state.doc.descendants((node, pos) => {
    const { src } = node.attrs
    if (node.type.name === "image" && uploads.has(src))
      found.push({ pos, end: pos + node.nodeSize, url: uploads.get(src) })
  })
  // From the end, so removing one doesn't shift the images before it.
  return found.reverse()
}

const uploadsPlugin = () =>
  new Plugin<Uploads>({
    key: uploadsKey,
    state: {
      init: () => new Map(),
      apply: (tr, uploads) => {
        const changes: [string, string | null | undefined][] | undefined =
          tr.getMeta(uploadsKey)
        return changes ? new Map([...uploads, ...changes]) : uploads
      },
    },
    // Points each image at its uploaded URL, or removes it when the upload failed,
    // including one that Redo or a paste brings back after its upload finished.
    appendTransaction: (_transactions, _oldState, state) => {
      const { tr } = state
      for (const { pos, end, url } of localImages(state)) {
        if (url) tr.setNodeAttribute(pos, "src", url)
        else if (url !== undefined) tr.delete(pos, end)
      }
      // Undo skips this step, so it never brings back the local URL.
      return tr.docChanged ? tr.setMeta("addToHistory", false) : undefined
    },
    props: {
      decorations: (state) =>
        DecorationSet.create(
          state.doc,
          localImages(state).map(({ pos, end }) =>
            Decoration.node(pos, end, { "data-uploading": "" })
          )
        ),
    },
  })

// Shows the images at once from local URLs, which uploadsPlugin swaps for the uploaded ones.
function insertImages(editor: TiptapEditor, files: File[], pos?: number) {
  const upload = uploadOf(editor)
  const previews = files
    .filter((file) => imageTypes.includes(file.type))
    .map((file) => ({ file, src: URL.createObjectURL(file) }))
  if (!upload || !previews.length) return

  const images = previews.map(({ src }) => ({ type: "image", attrs: { src } }))
  const chain = editor
    .chain()
    .focus()
    .setMeta(
      uploadsKey,
      previews.map(({ src }) => [src, undefined])
    )
  ;(pos === undefined
    ? chain.insertContent(images)
    : chain.insertContentAt(pos, images)
  ).run()
  previews.forEach(async ({ file, src }) => {
    let url: string | null = null
    try {
      url = await upload(file)
    } catch (error) {
      console.error(error)
    }
    if (!editor.isDestroyed)
      editor.view.dispatch(
        editor.state.tr
          .setMeta(uploadsKey, [[src, url]])
          .setMeta("addToHistory", false)
      )
    URL.revokeObjectURL(src)
  })
}

// The extensions the editor's controls use. Like StarterKit, configure one, or
// turn it off with false: EditorKit.configure({ table: false }).
const EditorKit = Extension.create<EditorKitOptions>({
  name: "editorKit",

  addExtensions() {
    const {
      starterKit,
      highlight,
      image,
      taskList,
      table,
      textAlign,
      placeholder,
      characterCount,
      markdown,
      upload,
    } = this.options
    return [
      StarterKit.configure({
        link: {
          openOnClick: false,
          enableClickSelection: true,
          defaultProtocol: "https",
        },
        ...starterKit,
      }),
      highlight !== false && Highlight.configure(highlight),
      image !== false && Image.configure(image),
      taskList !== false && TaskList,
      taskList !== false && TaskItem.configure({ nested: true, ...taskList }),
      table !== false &&
        TableKit.configure({ table: { resizable: true }, ...table }),
      textAlign !== false &&
        TextAlign.configure({ types: ["heading", "paragraph"], ...textAlign }),
      placeholder !== false &&
        Placeholder.configure({
          placeholder: "Write something…",
          ...(typeof placeholder === "string" ? { placeholder } : placeholder),
        }),
      characterCount !== false && CharacterCount.configure(characterCount),
      markdown !== false && Markdown.configure(markdown),
      markdown !== false && MarkdownPaste,
      image !== false &&
        !!upload &&
        FileHandler.configure({
          allowedMimeTypes: imageTypes,
          // A copied image also brings its HTML; upload it once instead of pasting both.
          consumePasteEvent: true,
          onPaste: (editor, files) => insertImages(editor, files),
          onDrop: (editor, files, pos) => insertImages(editor, files, pos),
        }),
    ].filter((extension) => extension !== false)
  },

  addProseMirrorPlugins() {
    return this.options.upload ? [uploadsPlugin()] : []
  },
})

/** A command for a control. Pass your own to EditorButton and the menus, such as one for an extension you added. */
type EditorAction = {
  label: string
  icon?: React.ReactNode
  /** Shown in the tooltip. Tiptap binds these keys already. */
  shortcut?: string
  isActive?: (editor: TiptapEditor) => boolean
  run: (chain: ChainedCommands) => ChainedCommands
}

// Every command the toolbar, bubble menu and slash menu offer, by name.
const actions = {
  paragraph: {
    label: "Text",
    shortcut: "Mod+Alt+0",
    icon: (
      <IconPlaceholder
        lucide="PilcrowIcon"
        tabler="IconPilcrow"
        hugeicons="ParagraphIcon"
        phosphor="ParagraphIcon"
        remixicon="RiParagraph"
      />
    ),
    isActive: (editor) => editor.isActive("paragraph"),
    run: (chain) => chain.setParagraph(),
  },
  heading1: {
    label: "Heading 1",
    shortcut: "Mod+Alt+1",
    icon: (
      <IconPlaceholder
        lucide="Heading1Icon"
        tabler="IconH1"
        hugeicons="Heading01Icon"
        phosphor="TextHOneIcon"
        remixicon="RiH1"
      />
    ),
    isActive: (editor) => editor.isActive("heading", { level: 1 }),
    run: (chain) => chain.toggleHeading({ level: 1 }),
  },
  heading2: {
    label: "Heading 2",
    shortcut: "Mod+Alt+2",
    icon: (
      <IconPlaceholder
        lucide="Heading2Icon"
        tabler="IconH2"
        hugeicons="Heading02Icon"
        phosphor="TextHTwoIcon"
        remixicon="RiH2"
      />
    ),
    isActive: (editor) => editor.isActive("heading", { level: 2 }),
    run: (chain) => chain.toggleHeading({ level: 2 }),
  },
  heading3: {
    label: "Heading 3",
    shortcut: "Mod+Alt+3",
    icon: (
      <IconPlaceholder
        lucide="Heading3Icon"
        tabler="IconH3"
        hugeicons="Heading03Icon"
        phosphor="TextHThreeIcon"
        remixicon="RiH3"
      />
    ),
    isActive: (editor) => editor.isActive("heading", { level: 3 }),
    run: (chain) => chain.toggleHeading({ level: 3 }),
  },
  bulletList: {
    label: "Bullet list",
    shortcut: "Mod+Shift+8",
    icon: (
      <IconPlaceholder
        lucide="ListIcon"
        tabler="IconList"
        hugeicons="LeftToRightListBulletIcon"
        phosphor="ListBulletsIcon"
        remixicon="RiListUnordered"
      />
    ),
    isActive: (editor) => editor.isActive("bulletList"),
    run: (chain) => chain.toggleBulletList(),
  },
  orderedList: {
    label: "Numbered list",
    shortcut: "Mod+Shift+7",
    icon: (
      <IconPlaceholder
        lucide="ListOrderedIcon"
        tabler="IconListNumbers"
        hugeicons="LeftToRightListNumberIcon"
        phosphor="ListNumbersIcon"
        remixicon="RiListOrdered"
      />
    ),
    isActive: (editor) => editor.isActive("orderedList"),
    run: (chain) => chain.toggleOrderedList(),
  },
  taskList: {
    label: "Task list",
    shortcut: "Mod+Shift+9",
    icon: (
      <IconPlaceholder
        lucide="ListTodoIcon"
        tabler="IconListCheck"
        hugeicons="CheckListIcon"
        phosphor="ListChecksIcon"
        remixicon="RiListCheck3"
      />
    ),
    isActive: (editor) => editor.isActive("taskList"),
    run: (chain) => chain.toggleTaskList(),
  },
  blockquote: {
    label: "Quote",
    shortcut: "Mod+Shift+B",
    icon: (
      <IconPlaceholder
        lucide="TextQuoteIcon"
        tabler="IconBlockquote"
        hugeicons="LeftToRightBlockQuoteIcon"
        phosphor="QuotesIcon"
        remixicon="RiDoubleQuotesL"
      />
    ),
    isActive: (editor) => editor.isActive("blockquote"),
    run: (chain) => chain.toggleBlockquote(),
  },
  codeBlock: {
    label: "Code block",
    shortcut: "Mod+Alt+C",
    icon: (
      <IconPlaceholder
        lucide="SquareCodeIcon"
        tabler="IconSourceCode"
        hugeicons="CodeSquareIcon"
        phosphor="CodeBlockIcon"
        remixicon="RiCodeBlock"
      />
    ),
    isActive: (editor) => editor.isActive("codeBlock"),
    run: (chain) => chain.toggleCodeBlock(),
  },
  horizontalRule: {
    label: "Divider",
    icon: (
      <IconPlaceholder
        lucide="MinusIcon"
        tabler="IconMinus"
        hugeicons="MinusSignIcon"
        phosphor="MinusIcon"
        remixicon="RiSeparator"
      />
    ),
    run: (chain) => chain.setHorizontalRule(),
  },
  table: {
    label: "Table",
    icon: (
      <IconPlaceholder
        lucide="TableIcon"
        tabler="IconTable"
        hugeicons="TableIcon"
        phosphor="TableIcon"
        remixicon="RiTable2"
      />
    ),
    isActive: (editor) => editor.isActive("table"),
    run: (chain) =>
      chain.insertTable({ rows: 3, cols: 3, withHeaderRow: true }),
  },
  addRowBefore: {
    label: "Insert row above",
    run: (chain) => chain.addRowBefore(),
  },
  addRowAfter: {
    label: "Insert row below",
    run: (chain) => chain.addRowAfter(),
  },
  addColumnBefore: {
    label: "Insert column left",
    run: (chain) => chain.addColumnBefore(),
  },
  addColumnAfter: {
    label: "Insert column right",
    run: (chain) => chain.addColumnAfter(),
  },
  mergeOrSplit: {
    label: "Merge or split cells",
    run: (chain) => chain.mergeOrSplit(),
  },
  toggleHeaderRow: {
    label: "Toggle header row",
    run: (chain) => chain.toggleHeaderRow(),
  },
  deleteRow: { label: "Delete row", run: (chain) => chain.deleteRow() },
  deleteColumn: {
    label: "Delete column",
    run: (chain) => chain.deleteColumn(),
  },
  deleteTable: { label: "Delete table", run: (chain) => chain.deleteTable() },
  bold: {
    label: "Bold",
    shortcut: "Mod+B",
    icon: (
      <IconPlaceholder
        lucide="BoldIcon"
        tabler="IconBold"
        hugeicons="TextBoldIcon"
        phosphor="TextBIcon"
        remixicon="RiBold"
      />
    ),
    isActive: (editor) => editor.isActive("bold"),
    run: (chain) => chain.toggleBold(),
  },
  italic: {
    label: "Italic",
    shortcut: "Mod+I",
    icon: (
      <IconPlaceholder
        lucide="ItalicIcon"
        tabler="IconItalic"
        hugeicons="TextItalicIcon"
        phosphor="TextItalicIcon"
        remixicon="RiItalic"
      />
    ),
    isActive: (editor) => editor.isActive("italic"),
    run: (chain) => chain.toggleItalic(),
  },
  underline: {
    label: "Underline",
    shortcut: "Mod+U",
    icon: (
      <IconPlaceholder
        lucide="UnderlineIcon"
        tabler="IconUnderline"
        hugeicons="TextUnderlineIcon"
        phosphor="TextUnderlineIcon"
        remixicon="RiUnderline"
      />
    ),
    isActive: (editor) => editor.isActive("underline"),
    run: (chain) => chain.toggleUnderline(),
  },
  strike: {
    label: "Strikethrough",
    shortcut: "Mod+Shift+S",
    icon: (
      <IconPlaceholder
        lucide="StrikethroughIcon"
        tabler="IconStrikethrough"
        hugeicons="TextStrikethroughIcon"
        phosphor="TextStrikethroughIcon"
        remixicon="RiStrikethrough"
      />
    ),
    isActive: (editor) => editor.isActive("strike"),
    run: (chain) => chain.toggleStrike(),
  },
  code: {
    label: "Code",
    shortcut: "Mod+E",
    icon: (
      <IconPlaceholder
        lucide="CodeIcon"
        tabler="IconCode"
        hugeicons="SourceCodeIcon"
        phosphor="CodeIcon"
        remixicon="RiCodeLine"
      />
    ),
    isActive: (editor) => editor.isActive("code"),
    run: (chain) => chain.toggleCode(),
  },
  highlight: {
    label: "Highlight",
    shortcut: "Mod+Shift+H",
    icon: (
      <IconPlaceholder
        lucide="HighlighterIcon"
        tabler="IconHighlight"
        hugeicons="HighlighterIcon"
        phosphor="HighlighterIcon"
        remixicon="RiMarkPenLine"
      />
    ),
    isActive: (editor) => editor.isActive("highlight"),
    run: (chain) => chain.toggleHighlight(),
  },
  alignLeft: {
    label: "Align left",
    shortcut: "Mod+Shift+L",
    icon: (
      <IconPlaceholder
        lucide="TextAlignStartIcon"
        tabler="IconAlignLeft"
        hugeicons="TextAlignLeftIcon"
        phosphor="TextAlignLeftIcon"
        remixicon="RiAlignLeft"
      />
    ),
    isActive: (editor) => editor.isActive({ textAlign: "left" }),
    run: (chain) => chain.setTextAlign("left"),
  },
  alignCenter: {
    label: "Align center",
    shortcut: "Mod+Shift+E",
    icon: (
      <IconPlaceholder
        lucide="TextAlignCenterIcon"
        tabler="IconAlignCenter"
        hugeicons="TextAlignCenterIcon"
        phosphor="TextAlignCenterIcon"
        remixicon="RiAlignCenter"
      />
    ),
    isActive: (editor) => editor.isActive({ textAlign: "center" }),
    run: (chain) => chain.setTextAlign("center"),
  },
  alignRight: {
    label: "Align right",
    shortcut: "Mod+Shift+R",
    icon: (
      <IconPlaceholder
        lucide="TextAlignEndIcon"
        tabler="IconAlignRight"
        hugeicons="TextAlignRightIcon"
        phosphor="TextAlignRightIcon"
        remixicon="RiAlignRight"
      />
    ),
    isActive: (editor) => editor.isActive({ textAlign: "right" }),
    run: (chain) => chain.setTextAlign("right"),
  },
  alignJustify: {
    label: "Justify",
    shortcut: "Mod+Shift+J",
    icon: (
      <IconPlaceholder
        lucide="TextAlignJustifyIcon"
        tabler="IconAlignJustified"
        hugeicons="TextAlignJustifyCenterIcon"
        phosphor="TextAlignJustifyIcon"
        remixicon="RiAlignJustify"
      />
    ),
    isActive: (editor) => editor.isActive({ textAlign: "justify" }),
    run: (chain) => chain.setTextAlign("justify"),
  },
  undo: {
    label: "Undo",
    shortcut: "Mod+Z",
    icon: (
      <IconPlaceholder
        lucide="Undo2Icon"
        tabler="IconArrowBackUp"
        hugeicons="UndoIcon"
        phosphor="ArrowUUpLeftIcon"
        remixicon="RiArrowGoBackLine"
      />
    ),
    run: (chain) => chain.undo(),
  },
  redo: {
    label: "Redo",
    shortcut: "Mod+Shift+Z",
    icon: (
      <IconPlaceholder
        lucide="Redo2Icon"
        tabler="IconArrowForwardUp"
        hugeicons="RedoIcon"
        phosphor="ArrowUUpRightIcon"
        remixicon="RiArrowGoForwardLine"
      />
    ),
    run: (chain) => chain.redo(),
  },
} satisfies Record<string, EditorAction>

type EditorActionName = keyof typeof actions

const editorActions: Record<EditorActionName, EditorAction> = actions

const toAction = (action: EditorActionName | EditorAction) =>
  typeof action === "string" ? editorActions[action] : action

// Whether an action applies to the selection, and whether it can run there.
// Selectors read the editor from context, because useEditorState hands them the
// one it first saw, which is null until the editor is created in the browser.
function actionState(editor: TiptapEditor | null, action: EditorAction) {
  try {
    return {
      active: !!editor && !!action.isActive?.(editor),
      disabled: !editor?.isEditable || !action.run(editor.can().chain()).run(),
    }
  } catch {
    // Its command's extension isn't loaded, such as with EditorKit's table off.
    return { active: false, disabled: true }
  }
}

// Tooltips only render in the browser, so reading navigator here is safe.
const isMac =
  typeof navigator !== "undefined" &&
  /Mac|iPhone|iPad/.test(navigator.userAgent)

function formatShortcut(shortcut: string) {
  return isMac
    ? shortcut
        .replace("Mod", "⌘")
        .replace("Shift", "⇧")
        .replace("Alt", "⌥")
        .replaceAll("+", "")
    : shortcut.replace("Mod", "Ctrl")
}

type EditorFormat = "html" | "markdown"

type EditorProps = Omit<UseEditorOptions, "element"> & {
  className?: string
  children?: React.ReactNode
  "aria-label"?: string
  "aria-labelledby"?: string
  "aria-describedby"?: string
  "aria-invalid"?: boolean
  /** Submits the content with its form, under this name. */
  name?: string
  /** The content, to control the editor from state or a form library. */
  value?: string
  onValueChange?: (value: string) => void
  /** Called with true when images start uploading, and false once none are. Hold off saving in between. */
  onUploadingChange?: (uploading: boolean) => void
  /** The form of `value`, `content`, `onValueChange` and the submitted field. */
  format?: EditorFormat
  /** Lets a form library focus the editor, such as on a validation error. */
  ref?: React.Ref<{ focus: () => void }>
}

// An empty editor reads as "", so a required field can tell it's empty. Images still
// uploading are left out, as their local URLs only work in this page.
function readContent(editor: TiptapEditor, format: EditorFormat) {
  const { tr } = editor.state
  for (const { pos, end } of localImages(editor.state)) tr.delete(pos, end)
  if (isNodeEmpty(tr.doc)) return ""
  return format === "markdown"
    ? editor.storage.markdown.manager.serialize(tr.doc.toJSON())
    : getHTMLFromFragment(tr.doc.content, editor.schema)
}

function Editor({
  className,
  children,
  "aria-label": ariaLabel = "Editor",
  "aria-labelledby": labelledBy,
  "aria-describedby": describedBy,
  "aria-invalid": invalid,
  name,
  value,
  onValueChange,
  onUploadingChange,
  format = "html",
  ref,
  extensions = [EditorKit],
  content = value,
  onUpdate,
  ...options
}: EditorProps) {
  // The value last typed or set, to tell a new value from an echo of typing.
  const last = React.useRef(value)
  // The form field, written directly so typing doesn't re-render the editor.
  const field = React.useRef<HTMLInputElement>(null)
  const editor = useEditor({
    // Render on the client only, so server HTML matches the first render.
    immediatelyRender: false,
    editorProps: {
      // Only attributes that are set: ProseMirror writes undefined as "undefined".
      attributes: {
        "aria-multiline": "true",
        ...(labelledBy
          ? { "aria-labelledby": labelledBy }
          : { "aria-label": ariaLabel }),
        ...(describedBy && { "aria-describedby": describedBy }),
        ...(invalid && { "aria-invalid": "true" }),
      },
    },
    ...options,
    extensions,
    content,
    ...(format === "markdown" && { contentType: "markdown" as const }),
    onUpdate: (props) => {
      const next = readContent(props.editor, format)
      last.current = next
      if (field.current) field.current.value = next
      onValueChange?.(next)
      onUpdate?.(props)
    },
  })
  const context = React.useMemo(() => ({ editor }), [editor])

  React.useEffect(() => {
    if (!editor || value === undefined || value === last.current) return
    last.current = value
    editor.commands.setContent(value, {
      emitUpdate: false,
      ...(format === "markdown" && { contentType: "markdown" as const }),
    })
    if (field.current) field.current.value = readContent(editor, format)
  }, [editor, value, format])

  // Fills the form field once the editor exists, or when a name is added later.
  React.useEffect(() => {
    if (editor && field.current)
      field.current.value = readContent(editor, format)
  }, [editor, name, format])

  const uploading = useEditorState({
    editor,
    selector: () => !!editor && localImages(editor.state).length > 0,
  })
  const reportUploading = React.useEffectEvent((uploading: boolean) =>
    onUploadingChange?.(uploading)
  )
  // The cleanup also reports the end when the editor goes away mid-upload.
  React.useEffect(() => {
    if (!uploading) return
    reportUploading(true)
    return () => reportUploading(false)
  }, [uploading])

  React.useImperativeHandle(
    ref,
    () => ({ focus: () => editor?.commands.focus() }),
    [editor]
  )

  return (
    <EditorContext.Provider value={context}>
      <div
        data-slot="editor"
        data-invalid={invalid || undefined}
        className={cn(
          "relative flex w-full flex-col rounded-lg border border-input bg-background transition-[color,box-shadow] has-[.tiptap:focus]:border-ring has-[.tiptap:focus]:ring-3 has-[.tiptap:focus]:ring-ring/50 data-invalid:border-destructive data-invalid:ring-3 data-invalid:ring-destructive/20 dark:data-invalid:border-destructive/50 dark:data-invalid:ring-destructive/40 has-data-[slot=editor-drag-handle]:[&_.tiptap]:ps-10",
          className
        )}
      >
        {children}
        {name && <input ref={field} type="hidden" name={name} />}
      </div>
    </EditorContext.Provider>
  )
}

function EditorContent({
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "ref">) {
  const { editor } = useCurrentEditor()

  return (
    <TiptapEditorContent
      editor={editor}
      data-slot="editor-content"
      className={cn(
        contentClassName,
        "flex flex-col not-first:border-t [&>.tiptap]:flex-1 [&>.tiptap]:px-4 [&>.tiptap]:py-3 [&>.tiptap]:outline-none",
        "**:data-uploading:animate-pulse **:data-uploading:opacity-60",
        className
      )}
      {...props}
    />
  )
}

function EditorToolbar({
  className,
  variant = "attached",
  ...props
}: React.ComponentProps<typeof Toolbar> & {
  /** A bar along the editor's edge, or a pill that floats above the text. */
  variant?: "attached" | "floating"
}) {
  return (
    <Toolbar
      data-slot="editor-toolbar"
      data-variant={variant}
      aria-label="Formatting"
      className={cn(
        "sticky z-10 flex-wrap",
        variant === "attached"
          ? // Sticks to the top or bottom of the viewport, whichever end of the editor it's on.
            "inset-y-0 w-full rounded-none border-0 not-first:border-t first:rounded-t-[calc(var(--radius-lg)-1px)] last:rounded-b-[calc(var(--radius-lg)-1px)]"
          : // Rests under the text, and floats above the screen's bottom edge while the text runs past it.
            "bottom-4 mx-auto my-3 max-w-[calc(100%-1.5rem)] justify-center shadow-lg",
        className
      )}
      {...props}
    />
  )
}

function TooltipButton({
  label,
  shortcut,
  ...props
}: React.ComponentProps<typeof ToolbarButton> & {
  label: string
  shortcut?: string
}) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={<ToolbarButton aria-label={label} {...props} />}
      />
      <TooltipContent>
        {label}
        {shortcut && <Kbd>{formatShortcut(shortcut)}</Kbd>}
      </TooltipContent>
    </Tooltip>
  )
}

function EditorButton({
  action: actionProp,
  ...props
}: Omit<React.ComponentProps<typeof ToolbarButton>, "children"> & {
  action: EditorActionName | EditorAction
}) {
  const { editor } = useCurrentEditor()
  const action = toAction(actionProp)
  const state = useEditorState({
    editor,
    selector: () => actionState(editor, action),
  })

  return (
    <TooltipButton
      data-slot="editor-button"
      label={action.label}
      shortcut={action.shortcut}
      aria-pressed={action.isActive ? state?.active : undefined}
      disabled={state?.disabled ?? true}
      onClick={() => editor && action.run(editor.chain().focus()).run()}
      {...props}
    >
      {action.icon}
    </TooltipButton>
  )
}

function EditorActionMenu({
  label,
  actions: actionsProp,
}: {
  /** Names the menu button, such as "Text style". */
  label: string
  actions: (EditorActionName | EditorAction)[]
}) {
  const { editor } = useCurrentEditor()
  const actions = actionsProp.map(toAction)
  const states = useEditorState({
    editor,
    selector: () => actions.map((action) => actionState(editor, action)),
  })
  // The button shows the active choice's icon, such as the current heading level.
  const current = actions.find((_, i) => states?.[i].active) ?? actions[0]
  // A menu item puts focus back in the editor, so only Escape returns it to the button.
  const finalFocus = () => !editor?.isFocused

  return (
    <DropdownMenu>
      <TooltipButton
        data-slot="editor-action-menu"
        label={label}
        disabled={states?.every((state) => state.disabled) ?? true}
        render={<DropdownMenuTrigger />}
        className="gap-0.5 px-1.5"
      >
        {current.icon}
        <IconPlaceholder
          lucide="ChevronDownIcon"
          tabler="IconChevronDown"
          hugeicons="ArrowDown01Icon"
          phosphor="CaretDownIcon"
          remixicon="RiArrowDownSLine"
          className="size-3 text-muted-foreground"
        />
      </TooltipButton>
      <DropdownMenuContent finalFocus={finalFocus} className="w-auto">
        {actions.map((action, i) => {
          const run = () => editor && action.run(editor.chain().focus()).run()
          return action.isActive ? (
            <DropdownMenuCheckboxItem
              key={action.label}
              checked={states?.[i].active}
              disabled={states?.[i].disabled}
              closeOnClick
              onCheckedChange={run}
            >
              {action.icon}
              {action.label}
            </DropdownMenuCheckboxItem>
          ) : (
            <DropdownMenuItem
              key={action.label}
              inset={!action.icon}
              disabled={states?.[i].disabled}
              onClick={run}
            >
              {action.icon}
              {action.label}
            </DropdownMenuItem>
          )
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

// Adds https:// to addresses typed without a scheme, such as example.com, but not
// to paths such as /about or #contact.
function withScheme(url: string) {
  return /^([a-z][a-z\d+.-]*:|[/#])/i.test(url) ? url : `https://${url}`
}

function UrlPopover({
  label,
  icon,
  active,
  disabled,
  defaultValue,
  placeholder,
  children,
  onSubmit,
  onRemove,
  onUpload,
}: {
  label: string
  icon: React.ReactNode
  active?: boolean
  disabled: boolean
  defaultValue?: string
  placeholder: string
  /** More fields, which onSubmit reads from the form's data. */
  children?: React.ReactNode
  onSubmit: (url: string, data: FormData) => void
  onRemove?: () => void
  /** Offers picking files too, and gets the ones picked. */
  onUpload?: (files: File[]) => void
}) {
  const { editor } = useCurrentEditor()
  const [open, setOpen] = React.useState(false)
  const fileInput = React.useRef<HTMLInputElement>(null)

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <TooltipButton
        label={label}
        aria-pressed={active}
        disabled={disabled}
        render={<PopoverTrigger />}
      >
        {icon}
      </TooltipButton>
      <PopoverContent finalFocus={() => !editor?.isFocused} className="w-80">
        <form
          className={cn("flex gap-2", children && "flex-col")}
          onSubmit={(event) => {
            event.preventDefault()
            // React passes a portal's submit to the editor's own form, if it's in one.
            event.stopPropagation()
            const data = new FormData(event.currentTarget)
            const url = String(data.get("url")).trim()
            // An address left as it was stays the same, such as images/chart.png.
            if (url)
              onSubmit(url === defaultValue ? url : withScheme(url), data)
            setOpen(false)
          }}
        >
          <Input
            name="url"
            inputMode="url"
            aria-label={`${label} URL`}
            placeholder={placeholder}
            defaultValue={defaultValue}
          />
          {children}
          <Button type="submit">Apply</Button>
          {onRemove && (
            <Button
              variant="ghost"
              size="icon"
              aria-label={`Remove ${label.toLowerCase()}`}
              onClick={() => {
                onRemove()
                setOpen(false)
              }}
            >
              <IconPlaceholder
                lucide="UnlinkIcon"
                tabler="IconUnlink"
                hugeicons="Unlink01Icon"
                phosphor="LinkBreakIcon"
                remixicon="RiLinkUnlink"
              />
            </Button>
          )}
        </form>
        {onUpload && (
          <>
            <input
              ref={fileInput}
              type="file"
              accept={imageTypes.join(",")}
              multiple
              hidden
              onChange={(event) => {
                onUpload([...(event.target.files ?? [])])
                event.target.value = ""
                setOpen(false)
              }}
            />
            <Button
              variant="outline"
              className="w-full"
              onClick={() => fileInput.current?.click()}
            >
              Upload from device
            </Button>
          </>
        )}
      </PopoverContent>
    </Popover>
  )
}

function EditorLinkButton() {
  const { editor } = useCurrentEditor()
  const state = useEditorState({
    editor,
    selector: () => ({
      href: editor?.getAttributes("link").href as string | undefined,
      disabled:
        !editor?.isEditable || !editor.can().setLink({ href: "https://" }),
    }),
  })

  return (
    <UrlPopover
      label="Link"
      icon={
        <IconPlaceholder
          lucide="LinkIcon"
          tabler="IconLink"
          hugeicons="Link01Icon"
          phosphor="LinkIcon"
          remixicon="RiLink"
        />
      }
      active={!!state?.href}
      disabled={state?.disabled ?? true}
      defaultValue={state?.href}
      placeholder="example.com"
      onSubmit={(href) => {
        if (!editor) return
        const chain = editor.chain().focus().extendMarkRange("link")
        // With nothing selected, the address becomes the link's text.
        ;(editor.state.selection.empty && !state?.href
          ? chain.insertContent({
              type: "text",
              text: href,
              marks: [{ type: "link", attrs: { href } }],
            })
          : chain.setLink({ href })
        ).run()
      }}
      onRemove={
        state?.href
          ? () =>
              editor?.chain().focus().extendMarkRange("link").unsetLink().run()
          : undefined
      }
    />
  )
}

function EditorImageButton() {
  const { editor } = useCurrentEditor()
  const state = useEditorState({
    editor,
    selector: () => ({
      // With an image selected, the fields edit it instead of adding one.
      image: editor?.isActive("image")
        ? (editor.getAttributes("image") as { src: string; alt: string | null })
        : null,
      disabled:
        !editor?.isEditable || !editor.can().setImage({ src: "https://" }),
    }),
  })

  return (
    <UrlPopover
      label="Image"
      icon={
        <IconPlaceholder
          lucide="ImageIcon"
          tabler="IconPhoto"
          hugeicons="Image01Icon"
          phosphor="ImageIcon"
          remixicon="RiImageLine"
        />
      }
      active={!!state?.image}
      disabled={state?.disabled ?? true}
      defaultValue={state?.image?.src}
      placeholder="example.com/image.png"
      onSubmit={(src, data) => {
        const image = { src, alt: String(data.get("alt")).trim() }
        const chain = editor?.chain().focus()
        ;(state?.image
          ? chain?.updateAttributes("image", image)
          : chain?.setImage(image)
        )?.run()
      }}
      onUpload={
        editor && uploadOf(editor)
          ? (files) => insertImages(editor, files)
          : undefined
      }
    >
      <Input
        name="alt"
        aria-label="Alt text"
        placeholder="Alt text (empty if decorative)"
        defaultValue={state?.image?.alt ?? ""}
      />
    </UrlPopover>
  )
}

// Keeps a wide toolbar off the screen's edges. The menus' defaults are constants
// because Tiptap dispatches a transaction whenever a menu's options change.
const bubbleMenuOptions: BubbleMenuProps["options"] = { shift: { padding: 8 } }

// Below the line rather than beside it, so it doesn't cover the placeholder.
const floatingMenuOptions: FloatingMenuProps["options"] = {
  placement: "bottom-start",
  shift: { padding: 8 },
}

function EditorBubbleMenu({
  className,
  children,
  options,
  ...props
}: Omit<BubbleMenuProps, "editor">) {
  const { editor } = useCurrentEditor()
  // BubbleMenu touches document as it renders, so wait for the browser's editor.
  if (!editor) return null

  return (
    <BubbleMenu
      data-slot="editor-bubble-menu"
      className="z-50"
      options={
        options ? { ...bubbleMenuOptions, ...options } : bubbleMenuOptions
      }
      {...props}
    >
      <Toolbar
        aria-label="Formatting"
        className={cn(
          "max-w-[calc(100vw-1rem)] flex-wrap shadow-md",
          className
        )}
      >
        {children}
      </Toolbar>
    </BubbleMenu>
  )
}

function EditorFloatingMenu({
  className,
  children,
  options,
  ...props
}: Omit<FloatingMenuProps, "editor">) {
  const { editor } = useCurrentEditor()
  // FloatingMenu touches document as it renders, so wait for the browser's editor.
  if (!editor) return null

  return (
    <FloatingMenu
      editor={editor}
      data-slot="editor-floating-menu"
      className="z-50"
      options={
        options ? { ...floatingMenuOptions, ...options } : floatingMenuOptions
      }
      {...props}
    >
      <Toolbar
        aria-label="Insert"
        className={cn(
          "max-w-[calc(100vw-1rem)] flex-wrap shadow-md",
          className
        )}
      >
        {children}
      </Toolbar>
    </FloatingMenu>
  )
}

const slashMenuActions: EditorActionName[] = [
  "paragraph",
  "heading1",
  "heading2",
  "heading3",
  "bulletList",
  "orderedList",
  "taskList",
  "blockquote",
  "codeBlock",
  "table",
  "horizontalRule",
]

// The handle's size, which it centers on a block's first line.
const handleSize = 24

// Hands a top-level block to ProseMirror's own dragging, which moves it on drop.
function dragBlock(
  view: EditorView,
  element: HTMLElement,
  event: React.DragEvent
) {
  const $pos = view.state.doc.resolve(view.posAtDOM(element, 0))
  const start = $pos.posAtIndex($pos.index(0), 0)
  view.dispatch(
    view.state.tr.setSelection(NodeSelection.create(view.state.doc, start))
  )
  const slice = view.state.selection.content()
  const { dom, text } = view.serializeForClipboard(slice)
  event.dataTransfer.clearData()
  event.dataTransfer.setData("text/html", dom.innerHTML)
  event.dataTransfer.setData("text/plain", text)
  event.dataTransfer.effectAllowed = "copyMove"
  event.dataTransfer.setDragImage(element, 0, 0)
  view.dragging = { slice, move: true }
}

// A drop outside the editor leaves the drag set, so clear it.
function endDrag(view: EditorView) {
  view.dragging = null
}

function EditorDragHandle({
  className,
  ...props
}: Omit<React.ComponentProps<"div">, "children">) {
  const { editor } = useCurrentEditor()
  const ref = React.useRef<HTMLDivElement>(null)
  const [block, setBlock] = React.useState<{
    element: HTMLElement
    top: number
    left: number
  } | null>(null)

  React.useEffect(() => {
    const root = ref.current?.closest<HTMLElement>("[data-slot=editor]")
    if (!editor || !root) return

    const onMove = (event: MouseEvent) => {
      const target = event.target as Node
      if (ref.current?.contains(target)) return
      const { dom } = editor.view
      if (!editor.isEditable || !dom.contains(target)) return setBlock(null)

      // The top-level block nearest the pointer, so gaps and thin rules still find one.
      let element: HTMLElement | undefined
      let distance = Infinity
      for (const child of dom.children) {
        const rect = child.getBoundingClientRect()
        if (rect.top - event.clientY > distance) break
        const next = Math.max(
          rect.top - event.clientY,
          0,
          event.clientY - rect.bottom
        )
        if (next < distance) {
          element = child as HTMLElement
          distance = next
        }
      }
      if (!element) return

      const rect = element.getBoundingClientRect()
      const rootRect = root.getBoundingClientRect()
      const line = Math.min(
        rect.height,
        parseFloat(getComputedStyle(element).lineHeight) || rect.height
      )
      setBlock({
        element,
        top: rect.top - rootRect.top - root.clientTop + (line - handleSize) / 2,
        left: rect.left - rootRect.left - root.clientLeft - handleSize - 8,
      })
    }
    const hide = () => setBlock(null)

    root.addEventListener("mousemove", onMove)
    root.addEventListener("mouseleave", hide)
    // Edits move the blocks, so wait for the pointer to move again.
    editor.on("update", hide)
    return () => {
      root.removeEventListener("mousemove", onMove)
      root.removeEventListener("mouseleave", hide)
      editor.off("update", hide)
    }
  }, [editor])

  return (
    // Pointer only: keyboard users move a block by cutting and pasting it.
    <div
      ref={ref}
      data-slot="editor-drag-handle"
      draggable
      aria-hidden
      onDragStart={(event) => {
        if (editor && block) dragBlock(editor.view, block.element, event)
      }}
      onDragEnd={() => editor && endDrag(editor.view)}
      className={cn(
        "absolute flex size-6 cursor-grab items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground active:cursor-grabbing [&_svg]:size-4",
        !block && "hidden",
        className
      )}
      style={block ? { top: block.top, left: block.left } : undefined}
      {...props}
    >
      <IconPlaceholder
        lucide="GripVerticalIcon"
        tabler="IconGripVertical"
        hugeicons="DragDropVerticalIcon"
        phosphor="DotsSixVerticalIcon"
        remixicon="RiDraggable"
      />
    </div>
  )
}

function EditorSlashMenu({
  actions = slashMenuActions,
}: {
  actions?: (EditorActionName | EditorAction)[]
}) {
  const { editor } = useCurrentEditor()
  const [match, setMatch] = React.useState<SuggestionProps<
    EditorAction,
    EditorAction
  > | null>(null)
  const [highlighted, setHighlighted] = React.useState(0)
  const listRef = React.useRef<HTMLDivElement>(null)
  const listId = React.useId()
  const open = !!match?.items.length

  // Leaves out what can't run here, such as tables when EditorKit's table is off.
  const filter = React.useEffectEvent((query: string) =>
    actions
      .map(toAction)
      .filter(
        (action) =>
          action.label.toLowerCase().includes(query.toLowerCase()) &&
          !actionState(editor, action).disabled
      )
  )

  const highlight = (index: number) => {
    setHighlighted(index)
    document
      .getElementById(`${listId}-${index}`)
      ?.scrollIntoView({ block: "nearest" })
  }

  const onKeyDown = React.useEffectEvent((event: KeyboardEvent) => {
    if (!match?.items.length) return false
    const count = match.items.length
    if (event.key === "ArrowDown") highlight((highlighted + 1) % count)
    else if (event.key === "ArrowUp")
      highlight((highlighted - 1 + count) % count)
    else if (event.key === "Enter" || event.key === "Tab")
      match.command(match.items[highlighted])
    else return false
    return true
  })

  // Registered here rather than in Editor, so the / trigger exists only with this menu.
  React.useEffect(() => {
    if (!editor) return
    const pluginKey = new PluginKey("slashMenu")
    editor.registerPlugin(
      Suggestion<EditorAction, EditorAction>({
        pluginKey,
        editor,
        char: "/",
        items: ({ query }) => filter(query),
        command: ({ editor, range, props: action }) =>
          action.run(editor.chain().focus().deleteRange(range)).run(),
        render: () => ({
          onStart: (props) => {
            setMatch(props)
            setHighlighted(0)
          },
          onUpdate: (props) => {
            setMatch(props)
            setHighlighted(0)
          },
          onExit: () => setMatch(null),
          onKeyDown: ({ event }) => onKeyDown(event),
        }),
      }),
      // First, so it gets Enter before the keymap that splits the line.
      (plugin, plugins) => [plugin, ...plugins]
    )
    return () => {
      if (!editor.isDestroyed) editor.unregisterPlugin(pluginKey)
    }
  }, [editor])

  // Positions the list at the caret, flips it near the viewport's edge and
  // closes it on a click outside.
  const mount = React.useEffectEvent((element: HTMLElement) =>
    match?.mount(element)
  )
  React.useLayoutEffect(() => {
    if (open && listRef.current) return mount(listRef.current)
  }, [open])

  // Focus stays in the editor, so it points screen readers at the highlighted option.
  React.useEffect(() => {
    if (!open || !editor) return
    const dom = editor.view.dom
    const option = `${listId}-${highlighted}`
    dom.setAttribute("aria-autocomplete", "list")
    dom.setAttribute("aria-controls", listId)
    dom.setAttribute("aria-activedescendant", option)
    return () => {
      dom.removeAttribute("aria-autocomplete")
      dom.removeAttribute("aria-controls")
      dom.removeAttribute("aria-activedescendant")
    }
  }, [open, editor, listId, highlighted])

  if (!open) return null

  return createPortal(
    <div
      ref={listRef}
      id={listId}
      role="listbox"
      aria-label="Blocks"
      data-slot="editor-slash-menu"
      className="z-50 max-h-72 min-w-48 overflow-y-auto rounded-lg bg-popover p-1 text-sm text-popover-foreground shadow-md ring-1 ring-foreground/10"
    >
      {match.items.map((action, index) => (
        <div
          key={action.label}
          id={`${listId}-${index}`}
          role="option"
          aria-selected={index === highlighted}
          // Keeps focus, and so the selection, in the editor.
          onMouseDown={(event) => event.preventDefault()}
          onMouseMove={() => setHighlighted(index)}
          onClick={() => match.command(action)}
          className="flex cursor-default items-center gap-2 rounded-md px-2 py-1.5 aria-selected:bg-accent aria-selected:text-accent-foreground [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-muted-foreground"
        >
          {action.icon}
          {action.label}
        </div>
      ))}
    </div>,
    document.body
  )
}

function EditorCharacterCount({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const { editor } = useCurrentEditor()
  const count = useEditorState({
    editor,
    selector: () => ({
      words: editor?.storage.characterCount?.words() ?? 0,
      characters: editor?.storage.characterCount?.characters() ?? 0,
    }),
  })
  const words = count?.words ?? 0
  const characters = count?.characters ?? 0

  return (
    <div
      data-slot="editor-character-count"
      className={cn(
        "px-4 py-1.5 text-xs text-muted-foreground tabular-nums not-first:border-t",
        className
      )}
      {...props}
    >
      {words} {words === 1 ? "word" : "words"} · {characters}{" "}
      {characters === 1 ? "character" : "characters"}
    </div>
  )
}

export {
  EditorKit,
  Editor,
  EditorContent,
  EditorToolbar,
  EditorButton,
  EditorActionMenu,
  EditorLinkButton,
  EditorImageButton,
  EditorBubbleMenu,
  EditorFloatingMenu,
  EditorDragHandle,
  EditorSlashMenu,
  EditorCharacterCount,
  editorActions,
  type EditorAction,
  type EditorActionName,
  type EditorKitOptions,
  type EditorFormat,
}

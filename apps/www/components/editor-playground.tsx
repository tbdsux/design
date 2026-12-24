"use client"

import { Fragment, useRef, useState } from "react"

import { BrowserCodeBlock } from "@/components/docs/code-frame"
import { InstallCommand } from "@/components/docs/install-command"
import { Choices } from "@/components/theme-customizer"
import { registryName } from "@/lib/registry"
import {
  Editor,
  EditorActionMenu,
  EditorBubbleMenu,
  EditorButton,
  EditorCharacterCount,
  EditorContent,
  EditorDragHandle,
  EditorFloatingMenu,
  EditorImageButton,
  EditorImageLibrary,
  EditorImageMenu,
  EditorKit,
  EditorLinkButton,
  EditorSlashMenu,
  EditorToolbar,
  type EditorActionName,
  type EditorFormat,
  type EditorKitOptions,
} from "@/registry/editor/ui/editor"
import { Button } from "@/registry/default/ui/button"
import { Label } from "@/registry/default/ui/label"
import { Switch } from "@/registry/default/ui/switch"
import { ToggleGroupItem } from "@/registry/default/ui/toggle-group"
import { ToolbarSeparator } from "@/registry/default/ui/toolbar"

const features = {
  heading: "Headings",
  codeBlock: "Code blocks",
  taskList: "Task lists",
  table: "Tables",
  image: "Images",
  highlight: "Highlight",
  textColor: "Text color",
  textAlign: "Alignment",
}
type Feature = keyof typeof features

const toolbars = {
  top: "Top",
  bottom: "Bottom",
  floating: "Floating",
  selection: "On selection",
  none: "None",
}

const menus = {
  bubble: "Bubble menu on selection",
  image: "Image menu on images",
  floating: "Block menu on empty lines",
  drag: "Drag handle",
  slash: "Slash commands",
  count: "Word count",
}
type Menu = keyof typeof menus

const tableActions: EditorActionName[] = [
  "table",
  "addRowBefore",
  "addRowAfter",
  "addColumnBefore",
  "addColumnAfter",
  "mergeOrSplit",
  "toggleHeaderRow",
  "deleteRow",
  "deleteColumn",
  "deleteTable",
]
const colorActions: EditorActionName[] = [
  "textColorDefault",
  "textColorGray",
  "textColorRed",
  "textColorOrange",
  "textColorYellow",
  "textColorGreen",
  "textColorBlue",
  "textColorPurple",
  "textColorPink",
]
const alignActions: EditorActionName[] = [
  "alignLeft",
  "alignCenter",
  "alignRight",
  "alignJustify",
]

// The feature an action needs, so turning a feature off drops its controls.
const requires: Partial<Record<EditorActionName, Feature>> = {
  heading1: "heading",
  heading2: "heading",
  heading3: "heading",
  codeBlock: "codeBlock",
  taskList: "taskList",
  highlight: "highlight",
  ...Object.fromEntries(tableActions.map((name) => [name, "table"])),
  ...Object.fromEntries(colorActions.map((name) => [name, "textColor"])),
  ...Object.fromEntries(alignActions.map((name) => [name, "textAlign"])),
}

type Part =
  | { kind: "button"; action: EditorActionName }
  | { kind: "menu"; label: string; actions: EditorActionName[] }
  | { kind: "link" }
  | { kind: "image" }

const button = (action: EditorActionName): Part => ({ kind: "button", action })
const menu = (label: string, actions: EditorActionName[]): Part => ({
  kind: "menu",
  label,
  actions,
})

const toolbarGroups: Part[][] = [
  [button("undo"), button("redo")],
  [
    menu("Text style", ["paragraph", "heading1", "heading2", "heading3"]),
    menu("List", ["bulletList", "orderedList", "taskList"]),
    button("blockquote"),
    button("codeBlock"),
  ],
  [
    ...(
      ["bold", "italic", "underline", "strike", "code", "highlight"] as const
    ).map(button),
    menu("Text color", colorActions),
    { kind: "link" },
    button("clearFormatting"),
  ],
  [menu("Align", alignActions)],
  [{ kind: "image" }, menu("Table", tableActions), button("horizontalRule")],
]
const bubbleParts: Part[] = [
  ...(["bold", "italic", "strike", "code", "highlight"] as const).map(button),
  { kind: "link" },
]
const floatingParts: Part[] = (
  [
    "heading1",
    "heading2",
    "bulletList",
    "taskList",
    "blockquote",
    "codeBlock",
  ] as const
).map(button)

// Drops the controls of features that are off, and menus left with one choice.
function keep(parts: Part[], on: Record<Feature, boolean>) {
  const available = (name: EditorActionName) =>
    !requires[name] || on[requires[name]]
  return parts.flatMap((part): Part[] => {
    if (part.kind === "button") return available(part.action) ? [part] : []
    if (part.kind === "image") return on.image ? [part] : []
    if (part.kind === "link") return [part]
    const actions = part.actions.filter(available)
    return actions.length > 1 ? [{ ...part, actions }] : []
  })
}

function renderPart(part: Part) {
  if (part.kind === "button")
    return <EditorButton key={part.action} action={part.action} />
  if (part.kind === "menu")
    return (
      <EditorActionMenu
        key={part.label}
        label={part.label}
        actions={part.actions}
      />
    )
  if (part.kind === "link") return <EditorLinkButton key="link" />
  return <EditorImageButton key="image" />
}

const componentOf = {
  button: "EditorButton",
  menu: "EditorActionMenu",
  link: "EditorLinkButton",
  image: "EditorImageButton",
}

function partCode(part: Part) {
  if (part.kind === "button") return `<EditorButton action="${part.action}" />`
  if (part.kind === "menu")
    return `<EditorActionMenu label="${part.label}" actions={[${part.actions.map((name) => `"${name}"`).join(", ")}]} />`
  return `<${componentOf[part.kind]} />`
}

// EditorKit's options that turn off the features that are off.
function kitOptions(on: Record<Feature, boolean>): Partial<EditorKitOptions> {
  const starterKit = {
    ...(!on.heading && { heading: false as const }),
    ...(!on.codeBlock && { codeBlock: false as const }),
  }
  return {
    ...(Object.keys(starterKit).length > 0 && { starterKit }),
    ...Object.fromEntries(
      (
        [
          "taskList",
          "table",
          "image",
          "highlight",
          "textColor",
          "textAlign",
        ] as const
      )
        .filter((feature) => !on[feature])
        .map((feature) => [feature, false])
    ),
  }
}

// Options as code, such as `{ table: false }`; they only hold objects and false.
const toCode = (options: object) =>
  JSON.stringify(options)
    .replace(/"(\w+)":/g, "$1: ")
    .replace(/,/g, ", ")
    .replace(/{/g, "{ ")
    .replace(/}/g, " }")

// Stands in for a real upload: it waits, then keeps the image in this page.
async function demoUpload(file: File) {
  await new Promise((resolve) => setTimeout(resolve, 1500))
  return URL.createObjectURL(file)
}

const libraryImages = [
  {
    src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    alt: "Mountain peaks rising above a sea of clouds",
  },
  {
    src: "https://images.unsplash.com/photo-1465869185982-5a1a7522cbcb?w=800&q=80",
    alt: "A bicycle leaning on a wall in a narrow street",
  },
  {
    src: "https://images.unsplash.com/photo-1548516173-3cabfa4607e9?w=800&q=80",
    alt: "A staircase climbing toward a pale sky",
  },
  {
    src: "https://images.unsplash.com/photo-1494337480532-3725c85fd2ab?w=800&q=80",
    alt: "Looking up at a jagged building facade",
  },
]

const libraryCode = `// The images to choose from, such as your media library.
const images = [
${libraryImages.map(({ src, alt }) => `  {\n    src: "${src}",\n    alt: "${alt}",\n  },`).join("\n")}
]`

const uploadCode = `// Sends an image to your storage and resolves to its URL.
async function upload(file: File) {
  const body = new FormData()
  body.append("file", file)
  const response = await fetch("/api/upload", { method: "POST", body })
  if (!response.ok) throw new Error("Upload failed")
  const { url } = await response.json()
  return url as string
}`

const saveCode = `// Sends the form, with the editor's content as "body".
async function save(formData: FormData) {
  await fetch("/api/posts", { method: "POST", body: formData })
}`

const initialContent = `
<h2>Make it yours</h2>
<p>Move the toolbar and turn features on and off, and the code below follows. Select text to format it, type <code>/</code> on a new line for blocks, or drag a block by the handle on its left.</p>
<ul data-type="taskList">
  <li data-type="taskItem" data-checked="true"><p>Pick where the toolbars go</p></li>
  <li data-type="taskItem" data-checked="false"><p>Turn off what you don't need</p></li>
</ul>
<table>
  <tr><th><p>Part</p></th><th><p>Shows</p></th></tr>
  <tr><td><p>Bubble menu</p></td><td><p>Over selected text</p></td></tr>
  <tr><td><p>Block menu</p></td><td><p>On an empty line</p></td></tr>
</table>
<pre><code>npx shadcn@latest add @tbdh-design/editor</code></pre>
`

// `children` is the page's header, shown above the editor.
export function EditorPlayground({ children }: { children: React.ReactNode }) {
  const [toolbar, setToolbar] = useState<keyof typeof toolbars>("top")
  const [shown, setShown] = useState<Record<Menu, boolean>>({
    bubble: true,
    image: true,
    floating: false,
    drag: true,
    slash: true,
    count: true,
  })
  const [on, setOn] = useState<Record<Feature, boolean>>({
    heading: true,
    codeBlock: true,
    taskList: true,
    table: true,
    image: true,
    highlight: true,
    textColor: true,
    textAlign: true,
  })
  const [format, setFormat] = useState<EditorFormat>("html")
  const [library, setLibrary] = useState(true)
  const [uploads, setUploads] = useState(false)
  const [form, setForm] = useState(false)
  const [submitted, setSubmitted] = useState<string | null>(null)
  const [uploading, setUploading] = useState(false)
  // The document in `format`. It also seeds the new editor a feature change makes.
  const [value, setValue] = useState(initialContent)
  // Reads the current editor's document, to convert it when the format changes.
  const read = useRef<((format: EditorFormat) => string) | null>(null)

  const changeFormat = (next: EditorFormat) => {
    if (read.current) setValue(read.current(next))
    setFormat(next)
  }

  const withLibrary = library && on.image
  const withUploads = uploads && on.image
  // The form waits for uploads, as a submit would leave out images still uploading.
  const waits = form && withUploads
  const options = kitOptions(on)
  const kitEntries = [toCode(options).slice(2, -2), withUploads && "upload"]
    .filter(Boolean)
    .join(", ")
  const kit = kitEntries ? `{ ${kitEntries} }` : ""
  const groups = toolbarGroups
    .map((group) => keep(group, on))
    .filter((group) => group.length)
  const bubble = keep(bubbleParts, on)
  const floating = keep(floatingParts, on)
  // The whole toolbar on selection takes the place of the short bubble menu.
  const showBubble = shown.bubble && toolbar !== "selection"
  const showImageMenu = shown.image && on.image

  const toolbarItems = groups.map((group, i) => (
    <Fragment key={i}>
      {i > 0 && <ToolbarSeparator />}
      {group.map(renderPart)}
    </Fragment>
  ))
  // top-14 clears this site's sticky header; it's left out of the code.
  const toolbarElement = (
    <EditorToolbar className="top-14">{toolbarItems}</EditorToolbar>
  )

  // The same structure as the editor below, as code to copy.
  const used = new Set([
    "Editor",
    "EditorContent",
    ...(kit ? ["EditorKit"] : []),
  ])
  const jsx: string[] = []
  // Inside a form, the editor sits one level deeper.
  const line = (depth: number, text: string) =>
    jsx.push("  ".repeat(depth + (form ? 3 : 2)) + text)
  const parts = (depth: number, list: Part[]) =>
    list.forEach((part) => {
      used.add(componentOf[part.kind])
      line(depth, partCode(part))
    })
  const wrap = (name: string, list: Part[]) => {
    used.add(name)
    line(1, `<${name}>`)
    parts(2, list)
    line(1, `</${name}>`)
  }
  const toolbarCode = (name = "EditorToolbar", props = "") => {
    used.add(name)
    line(1, `<${name}${props}>`)
    groups.forEach((group, i) => {
      if (i > 0) line(2, "<ToolbarSeparator />")
      parts(2, group)
    })
    line(1, `</${name}>`)
  }
  const attributes = [
    kit && `extensions={[EditorKit.configure(${kit})]}`,
    format === "markdown" && 'format="markdown"',
    form && 'name="body"',
    waits && "onUploadingChange={setUploading}",
  ].filter(Boolean)
  if (form) line(-1, '<form action={save} className="flex flex-col gap-3">')
  if (attributes.length > 1) {
    line(0, "<Editor")
    attributes.forEach((attribute) => line(1, `${attribute}`))
    line(0, ">")
  } else line(0, attributes.length ? `<Editor ${attributes[0]}>` : "<Editor>")
  if (toolbar === "top") toolbarCode()
  line(1, '<EditorContent className="min-h-72" />')
  if (toolbar === "floating")
    toolbarCode("EditorToolbar", ' variant="floating"')
  if (shown.count) {
    used.add("EditorCharacterCount")
    line(1, "<EditorCharacterCount />")
  }
  if (toolbar === "bottom") toolbarCode()
  if (toolbar === "selection") toolbarCode("EditorBubbleMenu")
  if (showBubble) wrap("EditorBubbleMenu", bubble)
  if (showImageMenu) {
    used.add("EditorImageMenu")
    line(1, "<EditorImageMenu />")
  }
  if (shown.floating) wrap("EditorFloatingMenu", floating)
  if (shown.drag) {
    used.add("EditorDragHandle")
    line(1, "<EditorDragHandle />")
  }
  if (shown.slash) {
    used.add("EditorSlashMenu")
    line(1, "<EditorSlashMenu />")
  }
  if (withLibrary) {
    used.add("EditorImageLibrary")
    line(1, "<EditorImageLibrary images={images} />")
  }
  line(0, "</Editor>")
  if (form) {
    line(
      0,
      `<Button type="submit"${waits ? " disabled={uploading}" : ""} className="self-end">`
    )
    line(1, "Save")
    line(0, "</Button>")
    line(-1, "</form>")
  }
  const code = [
    '"use client"',
    "",
    ...(waits ? ['import { useState } from "react"', ""] : []),
    "import {",
    ...[...used].sort().map((name) => `  ${name},`),
    '} from "@/components/ui/editor"',
    ...(toolbar !== "none" && groups.length > 1
      ? ['import { ToolbarSeparator } from "@/components/ui/toolbar"']
      : []),
    ...(form ? ['import { Button } from "@/components/ui/button"'] : []),
    "",
    ...(withLibrary ? [libraryCode, ""] : []),
    ...(withUploads ? [uploadCode, ""] : []),
    ...(form ? [saveCode, ""] : []),
    "export function TextEditor() {",
    ...(waits
      ? ["  const [uploading, setUploading] = useState(false)", ""]
      : []),
    "  return (",
    ...jsx,
    "  )",
    "}",
  ].join("\n")

  // Extensions and format are read once, so changing them makes a new editor.
  const editorElement = (
    <Editor
      key={`${kit} ${format}`}
      content={value}
      format={format}
      name={form ? "body" : undefined}
      onValueChange={setValue}
      onUploadingChange={setUploading}
      onCreate={({ editor }) => {
        read.current = (as) =>
          editor.isEmpty
            ? ""
            : as === "markdown"
              ? editor.getMarkdown()
              : editor.getHTML()
        setValue(read.current(format))
      }}
      extensions={[
        EditorKit.configure({
          ...options,
          ...(withUploads && { upload: demoUpload }),
        }),
      ]}
      aria-label="Playground"
    >
      {toolbar === "top" && toolbarElement}
      <EditorContent className="min-h-96" />
      {toolbar === "floating" && (
        <EditorToolbar variant="floating">{toolbarItems}</EditorToolbar>
      )}
      {shown.count && <EditorCharacterCount />}
      {toolbar === "bottom" && toolbarElement}
      {toolbar === "selection" && (
        <EditorBubbleMenu>{toolbarItems}</EditorBubbleMenu>
      )}
      {showBubble && (
        <EditorBubbleMenu>{bubble.map(renderPart)}</EditorBubbleMenu>
      )}
      {showImageMenu && <EditorImageMenu />}
      {shown.floating && (
        <EditorFloatingMenu>{floating.map(renderPart)}</EditorFloatingMenu>
      )}
      {shown.drag && <EditorDragHandle />}
      {shown.slash && <EditorSlashMenu />}
      {withLibrary && <EditorImageLibrary images={libraryImages} />}
    </Editor>
  )

  return (
    // On wide screens the settings are a full-height sidebar; on narrow ones they
    // go between the editor and its code.
    <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_18rem]">
      <div className="flex flex-col gap-8 p-6 md:p-10 lg:px-16">
        {children}
        {form ? (
          <form
            className="flex flex-col gap-3"
            onSubmit={(event) => {
              event.preventDefault()
              const body = new FormData(event.currentTarget).get("body")
              setSubmitted(String(body))
            }}
          >
            {editorElement}
            <Button type="submit" disabled={uploading} className="self-end">
              Save
            </Button>
          </form>
        ) : (
          editorElement
        )}
        <section className="flex flex-col gap-2">
          <h2 className="text-sm font-medium">
            {form
              ? "What the form sends as body"
              : `onValueChange (${format === "markdown" ? "Markdown" : "HTML"})`}
          </h2>
          <pre className="max-h-64 overflow-auto rounded-lg bg-muted p-3 font-mono text-xs whitespace-pre-wrap">
            {form
              ? (submitted ?? "Press Save to submit the form.")
              : value || "An empty editor gives an empty string."}
          </pre>
        </section>
      </div>

      <aside className="flex flex-col gap-6 border-y p-6 lg:sticky lg:top-14 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:h-[calc(100svh-3.5rem)] lg:overflow-y-auto lg:border-y-0 lg:border-l">
        <section className="flex flex-col gap-3">
          <h2 className="text-sm font-medium">Layout</h2>
          <Choices
            label="Toolbar"
            value={toolbar}
            onValueChange={(value) => setToolbar(value as typeof toolbar)}
            className="flex-wrap"
          >
            {Object.entries(toolbars).map(([value, label]) => (
              <ToggleGroupItem key={value} value={value} className="grow">
                {label}
              </ToggleGroupItem>
            ))}
          </Choices>
          {(Object.keys(menus) as Menu[]).map((key) => (
            <Setting
              key={key}
              label={menus[key]}
              checked={
                key === "bubble"
                  ? showBubble
                  : key === "image"
                    ? showImageMenu
                    : shown[key]
              }
              disabled={
                (key === "bubble" && toolbar === "selection") ||
                (key === "image" && !on.image)
              }
              onCheckedChange={(checked) =>
                setShown({ ...shown, [key]: checked })
              }
            />
          ))}
        </section>
        <section className="flex flex-col gap-3">
          <h2 className="text-sm font-medium">Features</h2>
          {(Object.keys(features) as Feature[]).map((key) => (
            <Setting
              key={key}
              label={features[key]}
              checked={on[key]}
              onCheckedChange={(checked) => setOn({ ...on, [key]: checked })}
            />
          ))}
        </section>
        <section className="flex flex-col gap-3">
          <h2 className="text-sm font-medium">Content</h2>
          <Choices
            label="Format"
            value={format}
            onValueChange={(next) => changeFormat(next as EditorFormat)}
          >
            <ToggleGroupItem value="html" className="grow">
              HTML
            </ToggleGroupItem>
            <ToggleGroupItem value="markdown" className="grow">
              Markdown
            </ToggleGroupItem>
          </Choices>
          <Setting
            label="Image library"
            checked={withLibrary}
            disabled={!on.image}
            onCheckedChange={setLibrary}
          />
          <Setting
            label="Image uploads"
            checked={withUploads}
            disabled={!on.image}
            onCheckedChange={setUploads}
          />
          <Setting
            label="Submit with a form"
            checked={form}
            onCheckedChange={(checked) => {
              setForm(checked)
              setSubmitted(null)
            }}
          />
        </section>
      </aside>

      <section className="flex flex-col gap-3 p-6 md:p-10 lg:px-16 lg:pt-0">
        <h2 className="text-xl font-semibold tracking-tight">Code</h2>
        <p className="text-muted-foreground">
          Add the editor to your project, then copy this component.
        </p>
        <InstallCommand
          command="run"
          packages={`shadcn@latest add @${registryName}/editor`}
        />
        <BrowserCodeBlock code={code} />
      </section>
    </div>
  )
}

function Setting({
  label,
  checked,
  disabled,
  onCheckedChange,
}: {
  label: string
  checked: boolean
  disabled?: boolean
  onCheckedChange: (checked: boolean) => void
}) {
  return (
    <Label className="justify-between font-normal">
      {label}
      <Switch
        checked={checked}
        disabled={disabled}
        onCheckedChange={onCheckedChange}
      />
    </Label>
  )
}

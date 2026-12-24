import { Image } from "@tiptap/extension-image"
import { TextAlign } from "@tiptap/extension-text-align"
import {
  NodeSelection,
  type Selection,
  type Transaction,
} from "@tiptap/pm/state"
import {
  commands,
  findParentNode,
  Mark,
  Node,
  type JSONContent,
  type ResizableNodeView,
} from "@tiptap/react"

/**
 * Tiptap's image, with an alignment. It's kept in data-align, as the resizable
 * view would lose the image's size to the inline style TextAlign writes.
 */
export const EditorImageNode = Image.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      textAlign: {
        default: null,
        parseHTML: (element) => element.dataset.align ?? null,
        renderHTML: ({ textAlign }) =>
          textAlign ? { "data-align": textAlign } : {},
      },
    }
  },

  addNodeView() {
    const createView = this.parent?.()
    if (!createView) return null
    return (props) => {
      const view = createView(props) as ResizableNodeView
      const update = view.update.bind(view)
      // Tiptap sizes the image only once, so follow later changes, such as Undo.
      view.update = (node, ...rest) => {
        if (!update(node, ...rest)) return false
        const { width } = node.attrs
        view.element.style.width = width ? `${width}px` : ""
        return true
      }
      return view
    }
  },
})

/** TextAlign, whose commands can also set the alignment of EditorImageNode. */
export const EditorTextAlign = TextAlign.extend({
  addGlobalAttributes() {
    return (this.parent?.() ?? []).map((group) => ({
      ...group,
      types: this.options.types.filter((type) => type !== "image"),
    }))
  },
})

const escapeAttribute = (value: unknown) =>
  String(value)
    .replace(/\s+/g, " ")
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")

/** Images in a grid. It holds image nodes, so they upload, move and take alt text like any other. */
export const Gallery = Node.create({
  name: "gallery",
  group: "block",
  content: "image+",

  addAttributes() {
    return {
      columns: {
        default: 3,
        parseHTML: ({ dataset }) =>
          ["2", "4"].includes(dataset.columns ?? "")
            ? Number(dataset.columns)
            : 3,
        renderHTML: ({ columns }) => ({ "data-columns": columns }),
      },
    }
  },

  parseHTML() {
    // One without images would get an empty image to fill it.
    return [
      { tag: 'div[data-type="gallery"]:has(img[src]:not([src^="data:"]))' },
    ]
  },

  renderHTML({ HTMLAttributes }) {
    return ["div", { "data-type": "gallery", ...HTMLAttributes }, 0]
  },

  // Markdown has no galleries, but takes HTML, which the editor reads back.
  renderMarkdown: ({ attrs, content = [] }: JSONContent) => {
    const images = content.map((image) => {
      const attributes = ["src", "alt", "title"]
        .filter((name) => image.attrs?.[name] != null)
        .map((name) => `${name}="${escapeAttribute(image.attrs?.[name])}"`)
      return `<img ${attributes.join(" ")}>`
    })
    return `<div data-type="gallery" data-columns="${attrs?.columns ?? 3}">${images.join("")}</div>`
  },

  addCommands() {
    return {
      // Text commands, such as lists, start with this one. It would lift a
      // selected image out and split the gallery around it.
      clearNodes: () => (props) =>
        !galleryAt(props.tr.selection) && commands.clearNodes()(props),
    }
  },

  addKeyboardShortcuts() {
    return {
      // Starts a line below the gallery, where Enter would split it in two.
      Enter: () => {
        const gallery = galleryAt(this.editor.state.selection)
        return (
          !!gallery &&
          this.editor.commands.insertContentAt(
            gallery.pos + gallery.node.nodeSize,
            { type: "paragraph" }
          )
        )
      },
    }
  },
})

/** The gallery that's selected, or that the selected image is in. */
export function galleryAt(selection: Selection) {
  if (
    selection instanceof NodeSelection &&
    selection.node.type.name === "gallery"
  )
    return { pos: selection.from, node: selection.node }
  return findParentNode((node) => node.type.name === "gallery")(selection)
}

/** Whether an image or a gallery is selected, rather than text. */
export const isImageSelection = (selection: Selection) =>
  selection instanceof NodeSelection &&
  ["image", "gallery"].includes(selection.node.type.name)

/** Swaps the selected image with the one before (-1) or after (1) it in its gallery. */
export function moveInGallery(tr: Transaction, by: -1 | 1) {
  const { selection } = tr
  if (!(selection instanceof NodeSelection)) return false
  const { $from, from, node } = selection
  if (
    $from.parent.type.name !== "gallery" ||
    !$from.parent.maybeChild($from.index() + by)
  )
    return false
  // An image takes up one position.
  tr.delete(from, from + 1).insert(from + by, node)
  tr.setSelection(NodeSelection.create(tr.doc, from + by))
  return true
}

const textColors = [
  "gray",
  "red",
  "orange",
  "yellow",
  "green",
  "blue",
  "purple",
  "pink",
] as const

export type TextColorName = (typeof textColors)[number]

/**
 * Text in one of a few named colors, which contentClassName sets for light and
 * dark. Colors pasted from other apps are dropped, as they may be unreadable here.
 */
export const TextColor = Mark.create({
  name: "textColor",

  addAttributes() {
    return {
      color: {
        default: null,
        parseHTML: (element) => element.dataset.color,
        renderHTML: ({ color }) => ({ "data-color": color }),
      },
    }
  },

  parseHTML() {
    return textColors.map((color) => ({ tag: `span[data-color="${color}"]` }))
  },

  renderHTML({ HTMLAttributes }) {
    return ["span", HTMLAttributes, 0]
  },
})

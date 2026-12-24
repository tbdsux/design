import assert from "node:assert/strict"
import { test } from "node:test"

import { MarkdownManager } from "@tiptap/markdown"
import { EditorState, NodeSelection } from "@tiptap/pm/state"
import { getSchema } from "@tiptap/react"
import { StarterKit } from "@tiptap/starter-kit"

import {
  EditorImageNode,
  Gallery,
  galleryAt,
  isImageSelection,
  moveInGallery,
  TextColor,
} from "../registry/editor/lib/editor-extensions.ts"

const extensions = [StarterKit, EditorImageNode, Gallery, TextColor]
const schema = getSchema(extensions)

const image = (src, alt = "") => ({ type: "image", attrs: { src, alt } })
const gallery = (...images) => ({
  type: "gallery",
  attrs: { columns: 2 },
  content: images,
})
const paragraph = (text, marks) => ({
  type: "paragraph",
  content: [{ type: "text", text, marks }],
})
const doc = (...content) => ({ type: "doc", content })
const stateOf = (json) =>
  EditorState.create({ doc: schema.nodeFromJSON(json), schema })

test("finds the gallery of a selected image, and a selected gallery", () => {
  const state = stateOf(doc(gallery(image("/a"), image("/b")), image("/c")))
  const select = (pos) => NodeSelection.create(state.doc, pos)

  for (const pos of [0, 1, 2]) assert.equal(galleryAt(select(pos)).pos, 0)
  assert.equal(galleryAt(select(4)), undefined)
  assert.ok([0, 1, 4].every((pos) => isImageSelection(select(pos))))
  assert.ok(!isImageSelection(stateOf(doc(paragraph("a"))).selection))
})

test("moves an image within its gallery only", () => {
  const { doc: node } = stateOf(
    doc(gallery(image("/a"), image("/b"), image("/c")), image("/d"))
  )
  const move = (pos, by) => {
    const { tr } = EditorState.create({
      doc: node,
      selection: NodeSelection.create(node, pos),
    })
    if (!moveInGallery(tr, by)) return null
    assert.equal(tr.selection.node.attrs.src, node.nodeAt(pos).attrs.src)
    return tr.doc
      .child(0)
      .content.content.map(({ attrs }) => attrs.src)
      .join("")
  }

  assert.equal(move(1, 1), "/b/a/c")
  assert.equal(move(2, 1), "/a/c/b")
  assert.equal(move(3, -1), "/a/c/b")
  assert.equal(move(1, -1), null)
  assert.equal(move(3, 1), null)
  assert.equal(move(5, -1), null)
})

test("a gallery goes with its last image, as when its uploads fail", () => {
  const { tr } = stateOf(
    doc(paragraph("a"), gallery(image("/a"), image("/b")), paragraph("b"))
  )
  tr.deleteRange(5, 6)
  assert.equal(tr.doc.child(1).childCount, 1)
  tr.deleteRange(4, 5)
  assert.equal(tr.doc.toString(), 'doc(paragraph("a"), paragraph("b"))')
})

test("writes galleries to Markdown as HTML, and drops text colors", () => {
  const markdown = new MarkdownManager({ extensions }).serialize(
    doc(
      paragraph("a", [{ type: "textColor", attrs: { color: "red" } }]),
      gallery(image("/a?b=1&c=2", 'A "big"\n\n<chart>'), image("/b"))
    )
  )
  assert.equal(
    markdown,
    'a\n\n<div data-type="gallery" data-columns="2"><img src="/a?b=1&amp;c=2" alt="A &quot;big&quot; &lt;chart&gt;"><img src="/b" alt=""></div>'
  )
})

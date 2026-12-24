"use client"

import {
  Editor,
  EditorButton,
  EditorContent,
  EditorImageButton,
  EditorImageLibrary,
  EditorImageMenu,
  EditorSlashMenu,
  EditorToolbar,
  type EditorImage,
} from "@/registry/editor/ui/editor"
import { ToolbarSeparator } from "@/registry/default/ui/toolbar"

const photo = (id: string, alt: string): EditorImage => ({
  src: `https://images.unsplash.com/photo-${id}?w=800&q=80`,
  alt,
})

const images = [
  photo(
    "1506905925346-21bda4d32df4",
    "Mountain peaks rising above a sea of clouds"
  ),
  photo(
    "1465869185982-5a1a7522cbcb",
    "A bicycle leaning on a wall in a narrow street"
  ),
  photo("1548516173-3cabfa4607e9", "A staircase climbing toward a pale sky"),
  photo("1494337480532-3725c85fd2ab", "Looking up at a jagged building facade"),
  photo("1497366754035-f200968a6e72", "A glass-walled office corridor"),
]

const content = `
<p>Select an image to change it, or type <code>/image</code> on a new line.</p>
<div data-type="gallery" data-columns="3">
  ${images
    .slice(0, 3)
    .map(({ src, alt }) => `<img src="${src}" alt="${alt}">`)
    .join("")}
</div>
`

export default function EditorGallery() {
  return (
    <Editor content={content} aria-label="Travel notes" className="max-w-lg">
      <EditorToolbar>
        <EditorButton action="bold" />
        <EditorButton action="italic" />
        <ToolbarSeparator />
        <EditorImageButton />
        <EditorButton action="imageLibrary" />
      </EditorToolbar>
      <EditorContent className="min-h-48" />
      <EditorImageMenu />
      <EditorSlashMenu />
      <EditorImageLibrary images={images} />
    </Editor>
  )
}

"use client"

import { useState } from "react"

import { Button } from "@/registry/default/ui/button"
import {
  Editor,
  EditorButton,
  EditorContent,
  EditorImageButton,
  EditorKit,
  EditorToolbar,
} from "@/registry/editor/ui/editor"

// Stands in for your upload: it waits, then keeps the image in this page.
// Yours sends the file to your storage and resolves to its public URL.
async function upload(file: File) {
  await new Promise((resolve) => setTimeout(resolve, 1500))
  return URL.createObjectURL(file)
}

export default function EditorUpload() {
  const [uploading, setUploading] = useState(false)

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <Editor
        content="<p>Paste or drop an image here, or pick one from the image button.</p>"
        extensions={[EditorKit.configure({ upload })]}
        onUploadingChange={setUploading}
        aria-label="Post"
      >
        <EditorToolbar>
          <EditorButton action="bold" />
          <EditorButton action="italic" />
          <EditorImageButton />
        </EditorToolbar>
        <EditorContent className="min-h-32" />
      </Editor>
      <Button disabled={uploading} className="self-end">
        {uploading ? "Uploading…" : "Post"}
      </Button>
    </div>
  )
}

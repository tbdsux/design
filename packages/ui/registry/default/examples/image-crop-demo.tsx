"use client"

import * as React from "react"

import { Button } from "@/registry/default/ui/button"
import {
  cropImage,
  ImageCrop,
  type CropArea,
} from "@/registry/default/ui/image-crop"

const src =
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80"

export default function ImageCropDemo() {
  const [area, setArea] = React.useState<CropArea | null>(null)
  const [result, setResult] = React.useState<string | null>(null)

  return (
    <div className="flex flex-col items-center gap-4">
      <ImageCrop
        src={src}
        alt="Mountains above the clouds"
        crossOrigin="anonymous"
        onCropChange={setArea}
        className="max-h-72"
      />
      <div className="flex items-center gap-3">
        <Button
          disabled={!area}
          onClick={async () => {
            const blob = await cropImage(src, area!)
            if (result) URL.revokeObjectURL(result)
            setResult(URL.createObjectURL(blob))
          }}
        >
          Crop
        </Button>
        <span className="text-sm text-muted-foreground tabular-nums">
          {area && `${area.width} × ${area.height} px`}
        </span>
      </div>
      {result && (
        // eslint-disable-next-line @next/next/no-img-element -- a blob: URL
        <img src={result} alt="Cropped" className="max-h-40 rounded-lg" />
      )}
    </div>
  )
}

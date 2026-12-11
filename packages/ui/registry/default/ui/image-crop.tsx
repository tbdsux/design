"use client"

import * as React from "react"
import { cn } from "cn"

/** A region of the image in its natural pixels. */
type CropArea = { x: number; y: number; width: number; height: number }

// The crop box as fractions of the image, so it survives the image resizing.
type Box = { x: number; y: number; w: number; h: number }
type Corner = "nw" | "ne" | "sw" | "se"

const clamp = (n: number, min: number, max: number) =>
  Math.min(max, Math.max(min, n))
const minSize = 0.05
const arrows: Record<string, [number, number]> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
}

// `k` is the box's height per unit of width in fractions, for a fixed aspect ratio.
function resize(
  start: Box,
  corner: Corner,
  px: number,
  py: number,
  k?: number
) {
  const sx = corner.endsWith("e") ? 1 : -1
  const sy = corner.startsWith("s") ? 1 : -1
  // The opposite corner stays put.
  const ax = sx > 0 ? start.x : start.x + start.w
  const ay = sy > 0 ? start.y : start.y + start.h
  const maxW = sx > 0 ? 1 - ax : ax
  const maxH = sy > 0 ? 1 - ay : ay
  let w = clamp((px - ax) * sx, minSize, maxW)
  let h = clamp((py - ay) * sy, minSize, maxH)
  if (k) {
    // Follow whichever side changed more, then fit inside the image.
    if (Math.abs(h / k - start.w) > Math.abs(w - start.w)) w = h / k
    w = Math.min(w, maxW, maxH / k)
    h = w * k
  }
  return { x: sx > 0 ? ax : ax - w, y: sy > 0 ? ay : ay - h, w, h }
}

// Rounds the edges rather than the sizes, so the area never passes the image,
// then keeps a fixed ratio exact, which rounding each side alone can miss by 1px.
function toArea(box: Box, nw: number, nh: number, aspect?: number): CropArea {
  const x = Math.round(box.x * nw)
  const y = Math.round(box.y * nh)
  let width = Math.round((box.x + box.w) * nw) - x
  let height = Math.round((box.y + box.h) * nh) - y
  if (aspect) {
    height = Math.min(Math.round(width / aspect), nh - y)
    width = Math.min(Math.round(height * aspect), nw - x)
  }
  return { x, y, width, height }
}

function ImageCrop({
  ref,
  className,
  alt,
  aspect,
  onCropChange,
  ...props
}: React.ComponentProps<"img"> & {
  /** Width divided by height, such as 1 for a square. Leave out for any shape. */
  aspect?: number
  onCropChange?: (area: CropArea) => void
}) {
  const imageRef = React.useRef<HTMLImageElement>(null)
  React.useImperativeHandle(ref, () => imageRef.current!, [])
  const drag = React.useRef<{
    corner: Corner | null
    box: Box
    x: number
    y: number
  }>(null)
  const [box, setBox] = React.useState<Box | null>(null)
  const hintId = React.useId()

  function update(next: Box) {
    setBox(next)
    const { naturalWidth: nw, naturalHeight: nh } = imageRef.current!
    onCropChange?.(toArea(next, nw, nh, aspect))
  }

  // Height per unit of width, in fractions of the image.
  function ratio() {
    const { naturalWidth: nw, naturalHeight: nh } = imageRef.current!
    return aspect ? nw / nh / aspect : undefined
  }

  // Starts with the largest centered box that fills 80% of the image.
  const reset = React.useEffectEvent(() => {
    const k = ratio()
    let [w, h] = [0.8, 0.8]
    if (k) [w, h] = w * k > 0.8 ? [0.8 / k, 0.8] : [0.8, 0.8 * k]
    update({ x: (1 - w) / 2, y: (1 - h) / 2, w, h })
  })

  // Resets on each new image, and when the aspect ratio changes. An image that
  // loaded before hydration fires no load event, so `complete` catches it.
  React.useEffect(() => {
    const image = imageRef.current!
    if (image.complete && image.naturalWidth) reset()
    image.addEventListener("load", reset)
    return () => image.removeEventListener("load", reset)
  }, [aspect])

  function pointer(event: React.PointerEvent) {
    const rect = imageRef.current!.getBoundingClientRect()
    return {
      x: (event.clientX - rect.left) / rect.width,
      y: (event.clientY - rect.top) / rect.height,
    }
  }

  return (
    <div
      data-slot="image-crop"
      className={cn(
        // h-fit stops a flex or grid parent stretching the box past the image.
        "relative h-fit w-fit max-w-full touch-none overflow-hidden rounded-lg select-none",
        className
      )}
      onPointerDown={(event) => {
        const target = event.target as HTMLElement
        // One pointer drags: a second finger or another button is ignored.
        if (
          !box ||
          !event.isPrimary ||
          event.button !== 0 ||
          !target.closest("[data-slot=image-crop-box]")
        )
          return
        event.currentTarget.setPointerCapture(event.pointerId)
        drag.current = {
          corner: (target.dataset.corner as Corner) ?? null,
          box,
          ...pointer(event),
        }
      }}
      onPointerMove={(event) => {
        const start = drag.current
        if (!start || !event.currentTarget.hasPointerCapture(event.pointerId))
          return
        const { x, y } = pointer(event)
        update(
          start.corner
            ? resize(start.box, start.corner, x, y, ratio())
            : {
                ...start.box,
                x: clamp(start.box.x + x - start.x, 0, 1 - start.box.w),
                y: clamp(start.box.y + y - start.y, 0, 1 - start.box.h),
              }
        )
      }}
      onLostPointerCapture={() => (drag.current = null)}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- any src, including blob: URLs */}
      <img
        ref={imageRef}
        alt={alt}
        draggable={false}
        className="block max-h-[inherit] max-w-full"
        {...props}
      />
      {box && (
        <div
          data-slot="image-crop-box"
          role="group"
          tabIndex={0}
          aria-label="Crop area"
          aria-describedby={hintId}
          className="absolute cursor-move shadow-[0_0_0_9999px] shadow-black/50 outline-2 -outline-offset-1 outline-white/80 focus-visible:outline-ring"
          style={{
            left: `${box.x * 100}%`,
            top: `${box.y * 100}%`,
            width: `${box.w * 100}%`,
            height: `${box.h * 100}%`,
          }}
          onKeyDown={(event) => {
            const [dx, dy] = arrows[event.key] ?? [0, 0]
            // Leaves shortcuts such as Alt+Left (Back) to the browser.
            if ((!dx && !dy) || event.altKey || event.ctrlKey || event.metaKey)
              return
            event.preventDefault()
            // Arrow keys move the box by 1% of the image; with Shift they resize it.
            const step = 0.01
            update(
              event.shiftKey
                ? resize(
                    box,
                    "se",
                    box.x + box.w + dx * step,
                    box.y + box.h + dy * step,
                    ratio()
                  )
                : {
                    ...box,
                    x: clamp(box.x + dx * step, 0, 1 - box.w),
                    y: clamp(box.y + dy * step, 0, 1 - box.h),
                  }
            )
          }}
        >
          {/* Physical left/right, like the box and the pointer math, so RTL
              doesn't swap the handles. */}
          {(["nw", "ne", "sw", "se"] as const).map((corner) => (
            <div
              key={corner}
              data-corner={corner}
              aria-hidden="true"
              className="absolute size-3.5 rounded-full border-2 border-white bg-black/40 data-[corner=ne]:-top-1.75 data-[corner=ne]:-right-1.75 data-[corner=ne]:cursor-nesw-resize data-[corner=nw]:-top-1.75 data-[corner=nw]:-left-1.75 data-[corner=nw]:cursor-nwse-resize data-[corner=se]:-right-1.75 data-[corner=se]:-bottom-1.75 data-[corner=se]:cursor-nwse-resize data-[corner=sw]:-bottom-1.75 data-[corner=sw]:-left-1.75 data-[corner=sw]:cursor-nesw-resize"
            />
          ))}
          <span id={hintId} className="sr-only">
            Arrow keys move the area. Shift and arrow keys resize it.
          </span>
        </div>
      )}
    </div>
  )
}

// Draws the area of the image onto a canvas and returns it as a Blob. Images from
// another origin need CORS headers, or the canvas can't be read; show those with
// crossOrigin="anonymous" too, or a cached non-CORS copy can fail this load.
async function cropImage(src: string, area: CropArea, type = "image/png") {
  const image = new Image()
  image.crossOrigin = "anonymous"
  image.src = src
  await image.decode()
  const canvas = document.createElement("canvas")
  canvas.width = area.width
  canvas.height = area.height
  canvas
    .getContext("2d")!
    .drawImage(
      image,
      area.x,
      area.y,
      area.width,
      area.height,
      0,
      0,
      area.width,
      area.height
    )
  return new Promise<Blob>((resolve, reject) =>
    canvas.toBlob(
      (blob) =>
        blob ? resolve(blob) : reject(new Error("Couldn't crop the image")),
      type
    )
  )
}

export { ImageCrop, cropImage, type CropArea }
